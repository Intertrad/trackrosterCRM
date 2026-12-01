import { publisher, type LegalDocument } from './legal-content';

// Keep paths and section IDs aligned with the French documents so shared links
// continue to work when the visitor changes language.
const contact =
  'For any questions, contact your administrator or INTERTRAD on 01 84 60 08 69, or write to TrackRoster, 91 rue du Faubourg Saint-Honoré, 75008 Paris, France.';

export const legalNoticeEn: LegalDocument = {
  path: '/mentions-legales',
  title: 'Legal notice',
  introduction: 'Information about TrackRoster, INTERTRAD’s internal prospecting tool.',
  sections: [
    {
      id: 'editeur',
      title: 'Publisher and internal use',
      paragraphs: [
        'TrackRoster is an internal INTERTRAD tool for authorised members of the company. It helps assign prospects, coordinate outreach and track team activities.',
      ],
      details: [
        { label: 'Company name', value: publisher.name },
        {
          label: 'Legal form and share capital',
          value:
            'SASU (French single-shareholder simplified joint-stock company), with share capital of €25,000',
        },
        { label: 'Registered office', value: publisher.address },
        { label: 'Company registration', value: 'RCS Paris 827 584 566' },
        { label: 'EU VAT number', value: 'FR07 827 584 566' },
        { label: 'Telephone', value: publisher.phone },
      ],
    },
    {
      id: 'publication-contact',
      title: 'Publication and contact',
      paragraphs: ['Publication director: Hasnain Muzaffar.', contact],
    },
    {
      id: 'hebergement',
      title: 'Hosting',
      paragraphs: [
        'TrackRoster uses hosting services from Vercel, Render and Supabase. The administrative addresses published by these providers are listed below; they do not necessarily indicate where data is stored.',
        '**To be completed: countries where Vercel processes website data, and the hosting providers’ telephone numbers.**',
      ],
      details: [
        {
          label: 'Website — Vercel',
          value: 'Vercel Inc. — 440 N Barranca Avenue #4133, Covina, CA 91723, United States.',
        },
        {
          label: 'Application server — Render',
          value:
            'Render Services, Inc. — 525 Brannan Street, Suite 300, San Francisco, CA 94107, United States. Servers located in Frankfurt, Germany (European Union).',
        },
        {
          label: 'Database and documents — Supabase',
          value:
            'Supabase Pte. Ltd. — 65 Chulia Street #38-02/03, OCBC Centre, Singapore 049513, Singapore. Database and documents hosted in Frankfurt, Germany (European Union).',
        },
      ],
    },
    {
      id: 'propriete-intellectuelle',
      title: 'Intellectual property and content',
      paragraphs: [
        'TrackRoster’s visual identity, text and interface are protected by the rights of INTERTRAD or their respective rights holders. Third-party components remain subject to their own licences.',
        'Documents, files and contact details available in the tool are reserved for authorised professional use. Access does not authorise their distribution or reuse outside that scope.',
      ],
      link: { href: '/conditions-utilisation', label: 'Read the terms of use' },
    },
  ],
};

export const privacyPolicyEn: LegalDocument = {
  path: '/confidentialite',
  title: 'Privacy',
  introduction: 'The data used in TrackRoster, team access and your rights.',
  sections: [
    {
      id: 'responsabilites',
      title: 'Data controller and contact',
      paragraphs: [
        'INTERTRAD is the controller for data processing carried out for its internal use of TrackRoster. This notice covers employees who use the tool and professional contacts recorded for prospecting.',
        contact,
      ],
    },
    {
      id: 'donnees',
      title: 'Data used',
      items: [
        'Accounts: name, work email address, hashed password, team, permissions and preferences.',
        'Prospecting: professional contact details, assignments, campaigns, notes, reports and follow-ups.',
        'Collaboration: messages, notifications and files added for work purposes.',
        'Traceability: activity history, session information and security logs.',
      ],
      paragraphs: [
        'This information comes from employees, administrators and files imported by the company. The sources of prospect data must be available to explain to the people concerned.',
        'Information needed for identification and permissions is essential to access the workspace. Notes and files must remain relevant to the task and must not contain unnecessary sensitive or private information.',
      ],
    },
    {
      id: 'finalites',
      title: 'Data use and activity monitoring',
      paragraphs: [
        'TrackRoster helps organise prospecting work, avoid simultaneous outreach, track follow-ups and secure access. Authorised managers can view assignments, recorded actions and activity indicators within their scope to coordinate teams.',
        'Work organisation and access security may rely on the company’s legitimate interests, provided the processing is necessary and individuals’ rights are respected. The legal basis for prospecting operations depends in particular on the channel used and the recipient; objections must be respected.',
      ],
    },
    {
      id: 'destinataires',
      title: 'Access and hosting',
      paragraphs: [
        'Access to data depends on each person’s permissions, team and scope. Managers and administrators access the information they need for their duties. Authorised technical personnel may access it for operations or support, limited to what they need.',
        'Vercel hosts the website. Render hosts the application server in Frankfurt, Germany. Supabase hosts the database and documents in Frankfurt, Germany, within the European Union.',
        '**To be completed: other countries where data is processed or accessed, particularly by Vercel, and safeguards applicable to any transfers outside the European Economic Area.**',
      ],
      link: { href: '/mentions-legales#hebergement', label: 'Hosting information' },
    },
    {
      id: 'conservation',
      title: 'Data retention',
      paragraphs: [
        'The planned retention period for personal data in TrackRoster is 120 days from the creation of each data item. The current version does not implement general automatic erasure at that deadline, so data may remain stored beyond that period.',
        'Deleting a prospect or contact currently archives it: the data remains in the database. When a message can be deleted, its text is erased, but its database record is retained.',
        'A database backup tool is available. Backup frequency, retention periods and deletion of older copies still need to be confirmed for the environment in use. Files and attachments require a separate backup.',
        '**To be completed: implementation of deletion or anonymisation after 120 days, backup frequency and retention periods, including file backups, and the time it takes for deleted data to disappear from those copies.**',
        'Removing access does not automatically delete shared history. Deletion requests are assessed in light of the purposes, individuals’ rights and applicable obligations.',
      ],
    },
    {
      id: 'droits',
      title: 'Your rights',
      paragraphs: [
        'You can request access to your data, rectification, erasure or restriction of processing. The rights to object and to data portability apply under the conditions set out in the GDPR. Where processing is based on consent, you can withdraw that consent for the future.',
        'Send your request to INTERTRAD with the subject “Personal data – TrackRoster”, using the contact details above. You can also lodge a complaint with the CNIL, the French data protection authority.',
      ],
      link: { href: 'https://www.cnil.fr/fr/plaintes', label: 'Contact the CNIL (in French)' },
    },
    {
      id: 'cookies',
      title: 'Sign-in and preferences',
      paragraphs: [
        'Authentication cookies maintain and renew your session until they expire or you sign out. Your browser also stores preferences such as language, the selected workspace and menu display.',
        'You can delete these items in your browser. This may interrupt your session or reset your preferences.',
      ],
    },
  ],
};

export const termsOfUseEn: LegalDocument = {
  path: '/conditions-utilisation',
  title: 'Terms of use',
  introduction: 'Rules for using TrackRoster as an authorised member of INTERTRAD.',
  sections: [
    {
      id: 'objet',
      title: 'An internal work tool',
      paragraphs: [
        'TrackRoster is reserved for authorised members of INTERTRAD for professional activities. It helps coordinate prospecting, track exchanges and prepare follow-ups. Its use is governed by the company’s instructions and security rules.',
      ],
    },
    {
      id: 'compte',
      title: 'Account and access',
      items: [
        'Use your own account and protect your credentials.',
        'Only access data and features authorised for your role.',
        'Do not share your account or bypass access restrictions.',
        'Promptly report any suspicious access or incident to your administrator.',
      ],
    },
    {
      id: 'coordination',
      title: 'Prospecting and activity tracking',
      paragraphs: [
        'Check the prospect’s assignment and contact rules before taking action. Enter accurate reports and relevant follow-ups. Exceptions follow the company’s approval process.',
        'A prospect’s availability in the tool does not in itself provide legal authorisation to contact them. Follow prospecting instructions and respect objections.',
      ],
    },
    {
      id: 'confidentialite',
      title: 'Confidentiality and data',
      paragraphs: [
        'Only add information that is useful for your duties and obtained within an authorised framework. Notes, messages and documents must remain professional, accurate and respectful of individuals.',
        'Do not share contact details, files or exports with unauthorised people. Do not use data for personal purposes or upload unlawful or malicious content.',
      ],
      link: { href: '/confidentialite', label: 'Read the privacy notice' },
    },
    {
      id: 'assistance',
      title: 'Support and end of access',
      paragraphs: [
        'If you encounter an error, inaccurate data or a technical problem, contact your administrator. Maintenance may temporarily interrupt access.',
        'Permissions may be changed or removed when duties change, someone moves to another team or leaves the company. Ending access does not automatically delete data or shared history.',
        contact,
      ],
    },
  ],
};
