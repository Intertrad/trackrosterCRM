'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowUpRight, FileText, ShieldCheck, KeyRound } from 'lucide-react';

import { MarketingHeader } from '@/components/marketing/marketing-header';
import { useMarketingLanguage } from '@/components/marketing/use-marketing-language';
import { type LegalDocument } from './legal-content';
import { MarketingFooter } from '@/components/marketing/marketing-footer';
import styles from './legal-page.module.css';

function LegalText({ text }: { text: string }) {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, index) =>
      part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
    );
}

export function LegalPage({
  document: frenchDocument,
  englishDocument,
}: {
  document: LegalDocument;
  englishDocument: LegalDocument;
}) {
  const [language, setLanguage] = useMarketingLanguage();
  const document = language === 'en' ? englishDocument : frenchDocument;
  const Icon =
    document.path === '/confidentialite'
      ? ShieldCheck
      : document.path === '/conditions-utilisation'
        ? KeyRound
        : FileText;

  useEffect(() => {
    window.document.title = `${document.title} | TrackRoster`;
  }, [document.title]);

  return (
    <div className={`marketing-page ${styles.page}`} lang={language}>
      <a className={styles.skipLink} href="#document">
        {language === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>
      <MarketingHeader
        language={language}
        onLanguageChange={setLanguage}
        sectionPrefix="/landing"
      />
      <main id="document" tabIndex={-1}>
        <div className={styles.body}>
          <article className={styles.article} aria-label={document.title}>
            <header className={styles.documentHeading}>
              <span className={styles.documentIcon}>
                <Icon size={24} aria-hidden="true" />
              </span>
              <h1>{document.title}</h1>
            </header>
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.section}
                aria-labelledby={`${section.id}-title`}
              >
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>
                    <LegalText text={paragraph} />
                  </p>
                ))}
                {section.details && (
                  <dl className={styles.details}>
                    {section.details.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                          <LegalText text={value} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.link && (
                  <Link className={styles.textLink} href={section.link.href}>
                    {section.link.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
      <MarketingFooter language={language} sectionPrefix="/landing" currentPath={document.path} />
    </div>
  );
}
