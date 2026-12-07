import { BrandLockup } from '@/components/ui/brand-mark';
import { LegalLinks } from '@/components/legal/legal-links';
import type { MarketingLanguage } from './use-marketing-language';

const footerText = {
  fr: {
    footerDescription: 'Plateforme de coordination de la prospection multi-entreprises.',
    footerProduct: 'Produit',
    antiCollision: 'Anti-collision',
    roles: 'Rôles',
    security: 'Sécurité',
    pricing: 'Tarifs',
    footerRoles: 'Rôles',
    administrator: 'Administrateur',
    auditor: 'Auditeur',
    footerCompany: 'Entreprise',
    about: 'À propos',
    bookDemo: 'Réserver une démo',
    faq: 'FAQ',
    contact: 'Contact',
    status: 'Statut',
  },
  en: {
    footerDescription: 'Coordination platform for multi-company prospecting.',
    footerProduct: 'Product',
    antiCollision: 'Anti-collision',
    roles: 'Roles',
    security: 'Security',
    pricing: 'Pricing',
    footerRoles: 'Roles',
    administrator: 'Administrator',
    auditor: 'Auditor',
    footerCompany: 'Company',
    about: 'About',
    bookDemo: 'Book a demo',
    faq: 'FAQ',
    contact: 'Contact',
    status: 'Status',
  },
};

export function MarketingFooter({
  language = 'fr',
  sectionPrefix = '',
  currentPath,
}: {
  language?: MarketingLanguage;
  sectionPrefix?: string;
  currentPath?: string;
}) {
  const copy = footerText[language];
  return (
    <footer className="marketing-footer" lang={language}>
      <div className="marketing-container marketing-footer-grid">
        <div className="marketing-footer-brand">
          <BrandLockup />
          <p>{copy.footerDescription}</p>
        </div>
        <div>
          <strong>{copy.footerProduct}</strong>
          <a href={`${sectionPrefix}#engine`}>{copy.antiCollision}</a>
          <a href={`${sectionPrefix}#roles`}>{copy.roles}</a>
          <a href={`${sectionPrefix}#security`}>{copy.security}</a>
          <a href={`${sectionPrefix}#pricing`}>{copy.pricing}</a>
        </div>
        <div>
          <strong>{copy.footerRoles}</strong>
          <a href={`${sectionPrefix}#roles`}>{language === 'fr' ? 'Prospecteur' : 'Prospector'}</a>
          <a href={`${sectionPrefix}#roles`}>Manager</a>
          <a href={`${sectionPrefix}#roles`}>{language === 'fr' ? 'Direction' : 'Director'}</a>
          <a href={`${sectionPrefix}#security`}>{copy.administrator}</a>
          <a href={`${sectionPrefix}#security`}>{copy.auditor}</a>
        </div>
        <div>
          <strong>{copy.footerCompany}</strong>
          <a href={`${sectionPrefix}#product`}>{copy.about}</a>
          <a href={`${sectionPrefix}#demo`}>{copy.bookDemo}</a>
          <a href={`${sectionPrefix}#faq`}>{copy.faq}</a>
          <a href="mailto:hello@trackroster.com">{copy.contact}</a>
          <a href={`${sectionPrefix}#security`}>{copy.status}</a>
        </div>
      </div>
      <div className="marketing-container marketing-footer-bottom">
        <span>© 2026 TrackRoster · INTERTRAD</span>
        <LegalLinks
          currentPath={currentPath}
          language={language}
          className="marketing-legal-links"
        />
      </div>
    </footer>
  );
}
