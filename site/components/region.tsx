'use client';
import { useContent } from '@/lib/i18n';
export default function Region() {
  const t = useContent();
  return (
    <section className="region section-pad" id="nevsehir">
      <div className="region-grid">
        <figure className="region-photo reveal">
          <img
            src="/region/kapadokya-1200.webp"
            srcSet="/region/kapadokya-800.webp 800w, /region/kapadokya-1200.webp 1200w"
            sizes="(max-width: 767px) 88vw, 45vw"
            width="1200"
            height="900"
            alt={t.region.photoAlt}
            loading="lazy"
          />
        </figure>
        <div className="region-copy reveal">
          <p className="eyebrow">{t.region.eyebrow}</p>
          <h2>
            {t.region.heading[0]}
            <br />
            <em>{t.region.heading[1]}</em>
          </h2>
          <p className="region-body">{t.region.body}</p>
          <ul className="region-districts">
            {t.region.districts.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="region-note">{t.region.note}</p>
        </div>
      </div>
    </section>
  );
}
