export function flyToCart(source: HTMLElement | null) {
  const target = document.querySelector<HTMLElement>(".lv-header .lv-cart");
  if (!source || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = source.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  if (!start.width || !end.width) return;

  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.classList.add("cart-flight");
  ghost.style.left = start.left + "px";
  ghost.style.top = start.top + "px";
  document.body.append(ghost);
  const x = end.left + end.width / 2 - start.left - start.width / 2;
  const y = end.top + end.height / 2 - start.top - start.height / 2;
  const scale = 22 / start.width;
  const flight = ghost.animate([
    { transform: "translate(0, 0) scale(1)", opacity: 1 },
    { transform: `translate(${x * .55}px, ${y * .55 - 52}px) scale(${scale * 2.6})`, opacity: 1 },
    { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: .05 },
  ], { duration: 880, easing: "cubic-bezier(.22,.8,.3,1)" });
  flight.oncancel = () => ghost.remove();
  flight.onfinish = () => {
    ghost.remove();
    const timing = { duration: 620, easing: "ease-out" };
    target.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.16)", backgroundColor: "#94643e", borderColor: "#f6f6f2" },
      { transform: "scale(1)" },
    ], timing);
    target.querySelector("span")?.animate([
      { transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" },
    ], timing);
  };
}
