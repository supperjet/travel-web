import { execFile } from "node:child_process";
import { readdir, stat } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, promisify } from "node:util";

const run = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = join(root, "public");
const wrangler = join(root, "node_modules/wrangler/bin/wrangler.js");
const types = {
  ".webp": "image/webp", ".png": "image/png", ".avif": "image/avif",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif",
  ".svg": "image/svg+xml", ".ico": "image/x-icon",
};

async function collect(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collect(path));
      continue;
    }
    const type = types[extname(entry.name).toLowerCase()];
    if (!entry.isFile() || !type) continue;
    const key = relative(publicDir, path).split(sep).join("/");
    files.push({ path, key, type, size: (await stat(path)).size });
  }
  return files;
}

const { values } = parseArgs({
  options: {
    bucket: { type: "string" },
    folder: { type: "string" },
    upload: { type: "boolean", default: false },
  },
});
const bucket = values.bucket ?? process.env.R2_BUCKET;
if (!bucket || !/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket)) {
  console.error("请指定有效的 R2 桶名，例如 npm run upload:images -- --bucket finerhours-assets");
  process.exit(1);
}

const folders = ["web", "host", "hotel"];
if (values.folder !== undefined && !folders.includes(values.folder)) {
  throw new Error("--folder 仅支持 web、host 或 hotel");
}
const files = [];
for (const folder of values.folder ? [values.folder] : folders) {
  const group = await collect(join(publicDir, "images", folder));
  console.log(`images/${folder}/：${group.length} 张`);
  files.push(...group);
}
if (!files.length) {
  console.log("所选目录暂无图片，已跳过。");
  process.exit(0);
}
const bytes = files.reduce((sum, file) => sum + file.size, 0);
console.log(`${files.length} 张图片，${(bytes / 1024 / 1024).toFixed(2)} MiB，目标桶 ${bucket}`);
if (!values.upload) {
  for (const file of files) console.log(`${bucket}/${file.key}  ${file.type}`);
  console.log("仅预览。添加 --upload 执行远端上传，同名文件会被覆盖。");
} else {
  const failed = [];
  let completed = 0;
  const queue = files.values();
  async function worker() {
    for (const file of queue) {
      try {
        await run(process.execPath, [
          wrangler, "r2", "object", "put", `${bucket}/${file.key}`,
          "--remote", "--file", file.path, "--content-type", file.type,
          "--cache-control", "public, max-age=3600",
        ], { cwd: root });
        console.log(`[${++completed}/${files.length}] ${file.key}`);
      } catch (error) {
        console.error(file.key, error.stderr || error.message);
        failed.push(file.key);
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  console.log(`成功 ${completed}，失败 ${failed.length}`);
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exitCode = 1;
  }
}
