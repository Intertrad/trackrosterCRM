'use client';

import Link from 'next/link';
import { Globe2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLockup } from '@/components/ui/brand-mark';
import { type MarketingLanguage } from './use-marketing-language';

const navItems = ['#product', '#engine', '#roles', '#security', '#pricing'];
const headerText = {
  fr: {
    home: 'Accueil TrackRoster',
    product: 'Produit',
    antiCollision: 'Anti-collision',
    roles: 'Rôles',
    security: 'Sécurité',
    pricing: 'Tarifs',
    signIn: 'Se connecter',
    bookDemo: 'Réserver une démo',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageLabel: 'Langue de l’interface',
    languageHint: 'Changer de langue',
  },
  en: {
    home: 'TrackRoster home',
    product: 'Product',
    antiCollision: 'Anti-collision',
    roles: 'Roles',
    security: 'Security',
    pricing: 'Pricing',
    signIn: 'Sign in',
    bookDemo: 'Book a demo',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Interface language',
    languageHint: 'Change language',
  },
};

export function MarketingHeader({
  language,
  onLanguageChange,
  sectionPrefix = '',
}: {
  language: MarketingLanguage;
  onLanguageChange: (language: MarketingLanguage) => void;
  sectionPrefix?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = headerText[language];
  function closeMenu() {
    setMenuOpen(false);
  }
  return (
    <header className="marketing-header" lang={language}>
      <div className="marketing-container marketing-header-inner">
        <Link
          href={sectionPrefix || '/'}
          className="marketing-brand"
          aria-label={copy.home}
          onClick={closeMenu}
        >
          <BrandLockup />
        </Link>
        <nav className={`marketing-nav ${menuOpen ? 'is-open' : ''}`} aria-label={copy.product}>
          {navItems.map((href, index) => {
            const labels = [
              copy.product,
              copy.antiCollision,
              copy.roles,
              copy.security,
              copy.pricing,
            ];
            return (
              <a href={`${sectionPrefix}${href}`} key={href} onClick={closeMenu}>
                {labels[index]}
              </a>
            );
          })}
          <div className="marketing-nav-actions marketing-nav-actions-mobile">
            <label className="marketing-language-picker">
              <span className="sr-only">{copy.languageLabel}</span>
              <Globe2 aria-hidden="true" />
              <select
                aria-label={copy.languageHint}
                value={language}
                onChange={(event) => onLanguageChange(event.target.value as MarketingLanguage)}
              >
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
            </label>
            <Link
              href="/login"
              className="marketing-button marketing-button-ghost"
              onClick={closeMenu}
            >
              {copy.signIn}
            </Link>
            <a
              href={`${sectionPrefix}#demo`}
              className="marketing-button marketing-button-primary"
              onClick={closeMenu}
            >
              {copy.bookDemo}
            </a>
          </div>
        </nav>
        <div className="marketing-nav-actions marketing-nav-actions-desktop">
          <label className="marketing-language-picker">
            <span className="sr-only">{copy.languageLabel}</span>
            <Globe2 aria-hidden="true" />
            <select
              aria-label={copy.languageHint}
              value={language}
              onChange={(event) => onLanguageChange(event.target.value as MarketingLanguage)}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
          </label>
          <Link href="/login" className="marketing-button marketing-button-ghost">
            {copy.signIn}
          </Link>
          <a href={`${sectionPrefix}#demo`} className="marketing-button marketing-button-primary">
            {copy.bookDemo}
          </a>
        </div>
        <button
          type="button"
          className="marketing-menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
