# Pages légales TrackRoster — usage interne

Version du 1er décembre 2026.

## Périmètre retenu

L’utilisateur a confirmé que TrackRoster est, pour le moment, un outil réservé
aux membres de son entreprise. Les trois pages décrivent donc cet usage :

- `/mentions-legales` : identité d’INTERTRAD, contact existant, hébergement et contenus.
- `/confidentialite` : données des collaborateurs et contacts professionnels,
  organisation du travail, visibilité des responsables, accès, conservation et droits.
- `/conditions-utilisation` : règles internes sur les comptes, la prospection,
  les données, l’assistance et la fin d’accès.

Les clauses sur les abonnements, clients externes, niveaux de service et contrats
commerciaux sont retirées. Les encadrés de préparation et l’exigence d’une adresse
e-mail dédiée sont retirés. Les contacts disponibles restent l’administrateur,
le téléphone et l’adresse postale d’INTERTRAD, sans inventer de nouvelle adresse.
Le header et le footer partagés avec l’accueil sont conservés.

Cette modification porte sur les textes légaux : elle ne modifie ni les droits
applicatifs ni les routes publiques existantes. Les métadonnées `noindex, follow`
sont conservées et ne constituent pas une restriction d’accès.

## Fichier à modifier par le collègue

Le contenu des trois documents est centralisé dans :

`apps/web/src/components/legal/legal-content.ts`

La traduction anglaise complète se trouve dans
`apps/web/src/components/legal/legal-content.en.ts`. Toute information complétée
doit être reportée dans les deux fichiers. Le sélecteur de langue de l’accueil
pilote aussi les trois documents, leur header et leur footer ; le choix est
conservé dans le navigateur. Les URL et les ancres restent identiques.

Les passages entourés de `**` sont affichés en gras. Remplacer les trois passages
« À compléter » avec les informations réelles :

| Document et section              | Informations à renseigner                                                                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `legalNotice`, `hebergement`     | Hébergeur(s) du site, de l’application et des données : nom, adresse, téléphone et pays d’hébergement. Préciser le service interne concerné en cas d’auto-hébergement.             |
| `privacyPolicy`, `destinataires` | Prestataires techniques, pays de traitement et garanties applicables en cas de transfert hors EEE. Ne pas annoncer une localisation ou une absence de transfert sans vérification. |
| `privacyPolicy`, `conservation`  | Durées et points de départ pour comptes, prospects, historiques, messages, fichiers et journaux ; suppression, éventuel archivage et rotation des sauvegardes.                     |

Le paragraphe sur l’hébergement de la confidentialité renvoie également à la
rubrique correspondante des mentions légales pour éviter des informations contradictoires.
Aucun hébergeur, pays ou délai n’a été inventé.

## Vérification de l’interface bilingue

- Les quatre tests du composant vérifient le changement de langue des trois
  documents, le header/footer, la préférence mémorisée, les ancres et les champs en gras.
- ESLint et la compilation Next.js avec TypeScript passent.
- Les trois routes locales répondent en HTTP 200.
- Après réinitialisation de l’outil navigateur, les effets ont été vérifiés dans
  Edge : mentions légales à 1528 et 390 px, confidentialité à 390 px pendant le
  défilement, conditions à 320 px avec changement anglais/français. Aucun
  débordement horizontal constaté sur les mesures effectuées ; aucune erreur
  console relevée à la fin du parcours. Les animations CSS des sections et la
  surbrillance au survol ont été confirmées par les styles calculés.
- Les règles CSS désactivent les mouvements avec `prefers-reduced-motion` et à
  l’impression ; ces deux modes n’ont pas fait l’objet d’une simulation navigateur.

## Points de préparation conservés hors de l’interface

Avant l’utilisation avec des données personnelles réelles, l’entreprise doit
arrêter les bases légales et les règles de conservation correspondant aux usages.
La notice évoque conditionnellement l’intérêt légitime pour l’organisation du travail
et la sécurité ; elle ne prétend pas qu’une analyse de mise en balance a été réalisée.
La base des opérations de prospection reste liée au canal et au destinataire.
Le responsable doit vérifier ces éléments dans son registre et informer les personnes
concernées, notamment de la visibilité des responsables sur l’activité.

Vérifier aussi les traceurs de la version effectivement déployée et les prestataires
techniques. Ne pas reprendre les promesses de la vitrine sur un hébergement en France
ou des restaurations testées sans preuve. La présente adaptation n’est pas une
certification de conformité et ne publie pas le site.

## Sources et faits repris

À la demande de l’utilisateur, les informations de l’éditeur proviennent de :

- Anivaya : `front-back/deploy/legal.public.json` du projet local.
- Glossa Nova : `maquette/Glossa-Nova-Mentions-legales.html`, version du 27 novembre 2026.

Les deux sources indiquent INTERTRAD, SASU au capital de 25 000 €, RCS Paris
827 584 566, TVA FR07 827 584 566, 91 rue du Faubourg Saint-Honoré, 75008 Paris,
01 84 60 08 69, et Hasnain Muzaffar comme directeur de la publication.
Aucun audit du registre des entreprises n’a été réalisé. Les prestataires et contacts
propres à Anivaya n’ont pas été copiés vers TrackRoster.

Le README, les cookies d’authentification, les préférences et la gestion des
habilitations de TrackRoster étayent les descriptions fonctionnelles. Références
consultées pour l’information sur les données personnelles :

- [CNIL — règles pour la gestion du personnel](https://www.cnil.fr/fr/les-regles-pour-la-gestion-du-personnel)
- [CNIL — informer les personnes](https://www.cnil.fr/fr/informer-les-personnes)
- [Service Public — mentions d’un site professionnel](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)
