/* @vitest-environment jsdom */

import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LegalPage } from './legal-page';
import { legalNotice, privacyPolicy, termsOfUse } from './legal-content';
import { legalNoticeEn, privacyPolicyEn, termsOfUseEn } from './legal-content.en';

const documents = [
  [legalNotice, legalNoticeEn],
  [privacyPolicy, privacyPolicyEn],
  [termsOfUse, termsOfUseEn],
] as const;

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('Legal document language', () => {
  it.each(documents)(
    'switches the full $title document and shared navigation together',
    (fr, en) => {
      render(<LegalPage document={fr} englishDocument={en} />);
      expect(screen.getByRole('heading', { level: 1, name: fr.title })).toBeInTheDocument();
      fireEvent.change(screen.getAllByRole('combobox', { name: 'Changer de langue' })[0]!, {
        target: { value: 'en' },
      });
      expect(screen.getByRole('heading', { level: 1, name: en.title })).toBeInTheDocument();
      const article = screen.getByRole('article', { name: en.title });
      for (const section of en.sections) {
        expect(within(article).getByRole('heading', { name: section.title })).toBeInTheDocument();
        expect(article.querySelector(`#${section.id}`)).not.toBeNull();
      }
      expect(article.closest('[lang]')).toHaveAttribute('lang', 'en');
      expect(document.documentElement.lang).toBe('en');
      expect(document.title).toBe(`${en.title} | TrackRoster`);
      const footer = screen.getByRole('contentinfo');
      expect(within(footer).getByRole('link', { name: en.title })).toHaveAttribute(
        'aria-current',
        'page',
      );
      expect(within(footer).getByRole('link', { name: 'Legal notice' })).toHaveAttribute(
        'hrefLang',
        'en',
      );
      expect(localStorage.getItem('trackroster-landing-language')).toBe('en');
      fireEvent.change(screen.getAllByRole('combobox', { name: 'Change language' })[0]!, {
        target: { value: 'fr' },
      });
      expect(screen.getByRole('heading', { level: 1, name: fr.title })).toBeInTheDocument();
      expect(document.documentElement.lang).toBe('fr');
    },
  );

  it('restores the landing language across legal pages and preserves missing information in bold', () => {
    localStorage.setItem('trackroster-landing-language', 'en');
    const first = render(<LegalPage document={legalNotice} englishDocument={legalNoticeEn} />);
    expect(screen.getByText(/^To be completed:/).tagName).toBe('STRONG');
    first.unmount();
    render(<LegalPage document={privacyPolicy} englishDocument={privacyPolicyEn} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy' })).toBeInTheDocument();
    expect(screen.getAllByText(/^To be completed:/)).toHaveLength(2);
    for (const placeholder of screen.getAllByText(/^To be completed:/)) {
      expect(placeholder.tagName).toBe('STRONG');
    }
    expect(screen.getByRole('link', { name: 'Hosting information' })).toHaveAttribute(
      'href',
      '/mentions-legales#hebergement',
    );
  });
});
