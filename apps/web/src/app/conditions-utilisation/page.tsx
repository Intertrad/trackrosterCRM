import type { Metadata } from 'next';
import { termsOfUse } from '@/components/legal/legal-content';
import { termsOfUseEn } from '@/components/legal/legal-content.en';
import { LegalPage } from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: termsOfUse.title,
  description: termsOfUse.introduction,
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <LegalPage document={termsOfUse} englishDocument={termsOfUseEn} />;
}
