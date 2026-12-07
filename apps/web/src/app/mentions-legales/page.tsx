import type { Metadata } from 'next';
import { legalNotice } from '@/components/legal/legal-content';
import { legalNoticeEn } from '@/components/legal/legal-content.en';
import { LegalPage } from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: legalNotice.title,
  description: legalNotice.introduction,
  robots: { index: false, follow: true },
};

export default function LegalNoticePage() {
  return <LegalPage document={legalNotice} englishDocument={legalNoticeEn} />;
}
