import { Link } from "../../components/app-link.js";
import { m } from "../../i18n/index.js";
import { SecondaryLink, Section } from "./public-parts.js";

/** The course's free guides, on its home page: the way in for readers and for search engines. */
export function GuideLinks() {
  const t = m.marketing.guides;
  return (
    <Section id="home-guides" title={t.title} lead={t.lead}>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {t.links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="block rounded-xl border border-primary/10 px-4 py-3 font-bold hover:underline dark:border-surface/10"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <SecondaryLink to={t.allTo}>{t.all}</SecondaryLink>
        <SecondaryLink to={t.blogTo}>{t.blog}</SecondaryLink>
      </div>
    </Section>
  );
}
