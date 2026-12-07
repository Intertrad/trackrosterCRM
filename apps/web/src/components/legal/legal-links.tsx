import Link from 'next/link';

export const legalLinks = [
  { href: '/mentions-legales', fr: 'Mentions légales', en: 'Legal notice' },
  { href: '/confidentialite', fr: 'Confidentialité', en: 'Privacy' },
  { href: '/conditions-utilisation', fr: 'Conditions d’utilisation', en: 'Terms of use' },
] as const;

export function LegalLinks({
  language = 'fr',
  currentPath,
  className,
}: {
  language?: 'fr' | 'en';
  currentPath?: string;
  className?: string;
}) {
  return (
    <nav
      aria-label={language === 'fr' ? 'Informations légales' : 'Legal information'}
      className={className}
    >
      {legalLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          hrefLang={language}
          aria-current={currentPath === link.href ? 'page' : undefined}
        >
          {link[language]}
        </Link>
      ))}
    </nav>
  );
}
