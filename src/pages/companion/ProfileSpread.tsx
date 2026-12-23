import { resourceUrl } from "../../assets";
import type { CompanionProfile } from "../../catalog/types";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Link } from "../../routing/navigation";

export function ProfileSpread({ name, profile }: { name: string; profile: CompanionProfile }) {
  const { t } = useLanguage();
  const ratings = profile.ratings;
  const portrait = profile.portraitUrl;
  const gallery = profile.galleryMedia ?? (profile.galleryUrls ?? []).map(url => ({ type: "IMAGE" as const, url }));
  return <>
    <div className="detail-breadcrumb"><Link to="/companions#hosts">← {t("companion.allHosts")}</Link></div>
    <section className="profile-spread">
      <div className="profile-story">
        <h1>{name}</h1>
        {ratings && <div className="profile-scores">
          {(["sights", "food", "nightlife"] as const).map(metric => <span key={metric}>{t(`companion.${metric}`)} {ratings[metric]}</span>)}
        </div>}
        <blockquote>{profile.introduction || profile.tagline}</blockquote>
        <p className="profile-byline">— {name}{profile.city && " · " + profile.city} · {t("nav.host")}</p>
      </div>
      <figure className="profile-image">{portrait ? <img src={resourceUrl(portrait)} alt={name} fetchPriority="high" /> : <span className="host-monogram">{name.split(" ").map(word => word[0]).join("")}</span>}</figure>
    </section>
    {gallery.length > 0 && <section className="profile-gallery">
      <p className="eyebrow">{t("companion.moments")}</p>
      <h2>{t("companion.gallery", { name })}</h2>
      <div>{gallery.map((media, index) => <figure key={media.url + index}>{media.type === "VIDEO"
        ? <video src={resourceUrl(media.url)} controls playsInline preload="metadata" aria-label={t("host.galleryVideo", { name, number: index + 1 })} />
        : <img src={resourceUrl(media.url)} loading="lazy" alt={t("companion.photo", { name, number: index + 1 })} />}</figure>)}</div>
    </section>}
  </>;
}
