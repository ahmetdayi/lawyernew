'use client';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { content } from '@/lib/content';
import { useContent } from '@/lib/i18n';

// Structured data stays in Turkish, matching the server-rendered page.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: content.tr.faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function Faq() {
  const t = useContent();
  return (
    <section className="faq section-pad" id="sss">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="faq-grid">
        <div className="faq-head reveal">
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2>
            {t.faq.heading[0]}
            <br />
            <em>{t.faq.heading[1]}</em>
          </h2>
          <p>{t.faq.intro}</p>
        </div>
        <Accordion className="faq-list">
          {t.faq.items.map(({ q, a }, i) => (
            <AccordionItem className="faq-item" key={i} value={String(i)}>
              <AccordionTrigger className="faq-trigger">
                <span className="expertise-number">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="faq-question">{q}</span>
              </AccordionTrigger>
              <AccordionContent className="faq-answer" keepMounted>
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
