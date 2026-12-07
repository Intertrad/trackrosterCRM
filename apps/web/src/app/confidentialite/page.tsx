import type { Metadata } from 'next';
import { privacyPolicy } from '@/components/legal/legal-content';
import { privacyPolicyEn } from '@/components/legal/legal-content.en';
import { LegalPage } from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.introduction,
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} englishDocument={privacyPolicyEn} />;
}
