export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  details?: { label: string; value: string }[];
  link?: { href: string; label: string };
}

export interface LegalDocument {
  path: string;
  title: string;
  introduction: string;
  sections: LegalSection[];
}

// Internal-use scope confirmed by the user. Publisher details come from the
// supplied Anivaya and Glossa Nova legal pages. Operational information for the
// colleague to complete is documented in docs/legal/CONTENT_REVIEW.md.
export const publisher = {
  name: 'INTERTRAD',
  address: '91 rue du Faubourg Saint-Honoré, 75008 Paris, France',
  phone: '01 84 60 08 69',
};

const contact =
  'Pour toute question, contactez votre administrateur ou INTERTRAD au 01 84 60 08 69, ou par courrier à l’attention de TrackRoster, 91 rue du Faubourg Saint-Honoré, 75008 Paris, France.';

export const legalNotice: LegalDocument = {
  path: '/mentions-legales',
  title: 'Mentions légales',
  introduction:
    'Les informations relatives à TrackRoster, outil interne de prospection d’INTERTRAD.',
  sections: [
    {
      id: 'editeur',
      title: 'Éditeur et usage interne',
      paragraphs: [
        'TrackRoster est un outil interne d’INTERTRAD destiné aux membres habilités de l’entreprise. Il permet de répartir les prospects, de coordonner les prises de contact et de suivre les actions des équipes.',
      ],
      details: [
        { label: 'Raison sociale', value: publisher.name },
        { label: 'Forme juridique et capital', value: 'SASU au capital de 25 000 €' },
        { label: 'Siège social', value: publisher.address },
        { label: 'Immatriculation', value: 'RCS Paris 827 584 566' },
        { label: 'TVA intracommunautaire', value: 'FR07 827 584 566' },
        { label: 'Téléphone', value: publisher.phone },
      ],
    },
    {
      id: 'publication-contact',
      title: 'Publication et contact',
      paragraphs: ['Directeur de la publication : Hasnain Muzaffar.', contact],
    },
    {
      id: 'hebergement',
      title: 'Hébergement',
      paragraphs: [
        'L’hébergement de TrackRoster repose sur les services de Vercel, Render et Supabase. Les coordonnées administratives publiées par ces prestataires sont indiquées ci-dessous ; elles ne désignent pas nécessairement le lieu de stockage des données.',
        '**À compléter : pays de traitement du site chez Vercel et coordonnées téléphoniques des hébergeurs.**',
      ],
      details: [
        {
          label: 'Site — Vercel',
          value: 'Vercel Inc. — 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.',
        },
        {
          label: 'Serveur de l’application — Render',
          value:
            'Render Services, Inc. — 525 Brannan Street, Suite 300, San Francisco, CA 94107, États-Unis. Serveurs situés à Francfort, en Allemagne (Union européenne).',
        },
        {
          label: 'Base de données et documents — Supabase',
          value:
            'Supabase Pte. Ltd. — 65 Chulia Street #38-02/03, OCBC Centre, Singapore 049513, Singapour. Base de données et documents hébergés à Francfort, en Allemagne (Union européenne).',
        },
      ],
    },
    {
      id: 'propriete-intellectuelle',
      title: 'Propriété intellectuelle et contenus',
      paragraphs: [
        'L’identité visuelle, les textes et l’interface de TrackRoster sont protégés par les droits d’INTERTRAD ou de leurs titulaires respectifs. Les composants tiers restent soumis à leurs propres licences.',
        'Les documents, fichiers et coordonnées accessibles dans l’outil sont réservés aux usages professionnels autorisés. Leur accès n’autorise pas leur diffusion ou leur réutilisation en dehors de ce cadre.',
      ],
      link: { href: '/conditions-utilisation', label: 'Consulter les règles d’utilisation' },
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  path: '/confidentialite',
  title: 'Confidentialité',
  introduction: 'Les données utilisées dans TrackRoster, les accès des équipes et vos droits.',
  sections: [
    {
      id: 'responsabilites',
      title: 'Responsable et contact',
      paragraphs: [
        'INTERTRAD est responsable des traitements de données réalisés pour son utilisation interne de TrackRoster. Cette notice concerne les collaborateurs qui utilisent l’outil et les contacts professionnels enregistrés pour la prospection.',
        contact,
      ],
    },
    {
      id: 'donnees',
      title: 'Données utilisées',
      items: [
        'Comptes : nom, adresse e-mail professionnelle, mot de passe haché, équipe, habilitations et préférences.',
        'Prospection : coordonnées professionnelles, affectations, campagnes, notes, comptes rendus et relances.',
        'Collaboration : messages, notifications et fichiers ajoutés dans le cadre du travail.',
        'Traçabilité : historique des actions, informations de session et journaux de sécurité.',
      ],
      paragraphs: [
        'Ces informations proviennent des collaborateurs, des administrateurs et des fichiers importés par l’entreprise. Les sources des données de prospects doivent pouvoir être précisées aux personnes concernées.',
        'Les informations nécessaires à l’identification et aux habilitations sont indispensables pour accéder à l’espace de travail. Les notes et fichiers doivent rester pertinents pour la mission et ne pas contenir d’informations sensibles ou privées inutiles.',
      ],
    },
    {
      id: 'finalites',
      title: 'Utilisation des données et suivi de l’activité',
      paragraphs: [
        'TrackRoster sert à organiser le travail de prospection, éviter les prises de contact simultanées, suivre les relances et sécuriser les accès. Les responsables habilités peuvent consulter les affectations, les actions enregistrées et les indicateurs d’activité de leur périmètre pour coordonner les équipes.',
        'L’organisation du travail et la sécurité des accès peuvent reposer sur l’intérêt légitime de l’entreprise, sous réserve de la nécessité du traitement et du respect des droits des personnes. La base légale des opérations de prospection dépend notamment du canal utilisé et du destinataire ; les demandes d’opposition doivent être respectées.',
      ],
    },
    {
      id: 'destinataires',
      title: 'Accès et hébergement',
      paragraphs: [
        'L’accès aux données dépend des habilitations, de l’équipe et du périmètre de chacun. Les responsables et les administrateurs accèdent aux informations nécessaires à leurs missions. Les intervenants techniques habilités peuvent y accéder pour l’exploitation ou l’assistance, dans la limite de leurs besoins.',
        'Vercel héberge le site. Render héberge le serveur de l’application à Francfort, en Allemagne. Supabase héberge la base de données et les documents à Francfort, en Allemagne, dans l’Union européenne.',
        '**À compléter : autres pays de traitement ou d’accès aux données, notamment chez Vercel, et garanties applicables aux éventuels transferts hors de l’Espace économique européen.**',
      ],
      link: { href: '/mentions-legales#hebergement', label: 'Informations sur l’hébergement' },
    },
    {
      id: 'conservation',
      title: 'Conservation des données',
      paragraphs: [
        'La durée de conservation prévue pour les données personnelles de TrackRoster est de 120 jours à compter de la création de chaque donnée. Dans la version actuelle, aucun effacement automatique général à cette échéance n’est mis en place : les données peuvent donc rester conservées au-delà de cette durée.',
        'La suppression d’un prospect ou d’un contact correspond actuellement à un archivage : les données restent en base. Lorsqu’un message peut être supprimé, son texte est effacé, mais son enregistrement est conservé.',
        'Un outil de sauvegarde de la base de données est disponible. La fréquence des sauvegardes, leur durée de conservation et l’effacement des anciennes copies restent à confirmer pour l’environnement utilisé. Les fichiers et pièces jointes nécessitent une sauvegarde distincte.',
        '**À compléter : mise en œuvre de la suppression ou de l’anonymisation à 120 jours, fréquence et durée de conservation des sauvegardes, y compris celles des fichiers, et délai de disparition des données supprimées dans ces copies.**',
        'Le retrait d’un accès ne supprime pas automatiquement l’historique partagé. Les demandes de suppression sont examinées en tenant compte des finalités, des droits des personnes et des obligations applicables.',
      ],
    },
    {
      id: 'droits',
      title: 'Vos droits',
      paragraphs: [
        'Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement. L’opposition et la portabilité s’appliquent dans les conditions prévues par le RGPD. Lorsqu’un traitement repose sur le consentement, celui-ci peut être retiré pour l’avenir.',
        'Adressez votre demande à INTERTRAD avec la mention « Données personnelles – TrackRoster », en utilisant les coordonnées ci-dessus. Vous pouvez également introduire une réclamation auprès de la CNIL.',
      ],
      link: { href: 'https://www.cnil.fr/fr/plaintes', label: 'Contacter la CNIL' },
    },
    {
      id: 'cookies',
      title: 'Connexion et préférences',
      paragraphs: [
        'Les cookies d’authentification maintiennent et renouvellent votre connexion jusqu’à leur expiration ou à votre déconnexion. Le navigateur conserve également des préférences, comme la langue, l’espace choisi et l’affichage du menu.',
        'Vous pouvez supprimer ces éléments dans votre navigateur. Cela peut interrompre votre connexion ou réinitialiser vos préférences.',
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  path: '/conditions-utilisation',
  title: 'Conditions d’utilisation',
  introduction: 'Les règles d’utilisation de TrackRoster par les membres habilités d’INTERTRAD.',
  sections: [
    {
      id: 'objet',
      title: 'Un outil de travail interne',
      paragraphs: [
        'TrackRoster est réservé aux membres habilités d’INTERTRAD pour leur activité professionnelle. Il permet de coordonner la prospection, de suivre les échanges et de préparer les relances. Son utilisation s’inscrit dans les consignes et les règles de sécurité de l’entreprise.',
      ],
    },
    {
      id: 'compte',
      title: 'Compte et accès',
      items: [
        'Utilisez votre compte personnel et protégez vos identifiants.',
        'Accédez uniquement aux données et aux fonctions autorisées pour votre rôle.',
        'Ne prêtez pas votre compte et ne contournez pas les restrictions d’accès.',
        'Signalez rapidement à l’administrateur tout accès suspect ou incident.',
      ],
    },
    {
      id: 'coordination',
      title: 'Prospection et suivi des actions',
      paragraphs: [
        'Vérifiez l’affectation du prospect et les règles de contact avant d’intervenir. Renseignez des comptes rendus exacts et les relances utiles. Les exceptions suivent le circuit d’autorisation de l’entreprise.',
        'La disponibilité d’un prospect dans l’outil ne suffit pas à autoriser légalement sa prise de contact. Respectez les consignes de prospection et les demandes d’opposition.',
      ],
    },
    {
      id: 'confidentialite',
      title: 'Confidentialité et données',
      paragraphs: [
        'N’ajoutez que des informations utiles à votre mission et obtenues dans un cadre autorisé. Les notes, messages et documents doivent rester professionnels, exacts et respectueux des personnes.',
        'Ne diffusez pas les coordonnées, fichiers ou exports à des personnes non habilitées. N’utilisez pas les données à des fins personnelles et ne déposez aucun contenu illicite ou malveillant.',
      ],
      link: { href: '/confidentialite', label: 'Consulter la notice de confidentialité' },
    },
    {
      id: 'assistance',
      title: 'Assistance et fin d’accès',
      paragraphs: [
        'En cas d’erreur, de donnée inexacte ou de difficulté technique, contactez votre administrateur. Des opérations de maintenance peuvent interrompre temporairement l’accès.',
        'Les habilitations peuvent être adaptées ou retirées en fonction des missions, d’un changement d’équipe ou d’un départ de l’entreprise. La fin d’un accès ne supprime pas automatiquement les données ni l’historique partagé.',
        contact,
      ],
    },
  ],
};
