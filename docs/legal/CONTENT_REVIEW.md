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

L’utilisateur a confirmé une durée de conservation de **120 jours à compter de
la création de chaque donnée** et les
prestataires **Vercel, Render et Supabase**. Ces informations sont reportées dans
les versions française et anglaise. Les adresses administratives sont issues de :

- [Vercel — Privacy Notice](https://vercel.com/legal/privacy-notice)
- [Render — Terms of Service](https://render.com/terms)
- [Supabase — Terms of Service](https://supabase.com/terms)

L’utilisateur indique ensuite que TrackRoster utilise le même hébergement
qu’Anivaya et demande de reprendre ses mentions. La référence locale
`Anivaya/front-back/deploy/legal.public.json` indique Vercel pour le site,
Francfort (Allemagne) pour Render et pour la base de données et les documents
Supabase. Ces informations sont reprises sur cette base déclarative, sans
vérification des réglages de déploiement de TrackRoster. Anivaya ne précise pas
les pays de traitement effectifs chez Vercel, ni les mécanismes précis encadrant
les transferts : ces points restent à compléter. Les adresses administratives
ne prouvent pas la localisation des données du projet. Pour Supabase,
vérifier l’entité contractante : les conditions standard désignent Supabase Pte. Ltd.
hors achat via AWS Marketplace.

Les passages entourés de `**` restent affichés en gras pour les précisions manquantes :

| Document et section              | Informations à renseigner                                                                                                                                                                 |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `legalNotice`, `hebergement`     | Pays de traitement effectifs chez Vercel ; coordonnées téléphoniques des hébergeurs.                                                                                                      |
| `privacyPolicy`, `destinataires` | Autres pays de traitement ou d’accès et garanties applicables aux éventuels transferts hors EEE.                                                                                          |
| `privacyPolicy`, `conservation`  | Mise en œuvre de la suppression ou de l’anonymisation à 120 jours ; fréquence et durée de conservation des sauvegardes, fichiers inclus ; délai d’effacement des données dans les copies. |

Le paragraphe sur l’hébergement de la confidentialité renvoie également à la
rubrique correspondante des mentions légales pour éviter des informations contradictoires.
La modification porte uniquement sur les textes. Elle ne configure pas de purge
automatique à 120 jours et ne vérifie pas les paramètres des services hébergés.
Aucun pays de stockage ou mécanisme de suppression n’a été supposé.

## Fonctionnement constaté dans le dépôt

L’examen du code du 1er décembre 2026 ne trouve pas de purge générale à 120 jours.
Les deux langues présentent donc cette durée comme une règle prévue, dont la mise
en œuvre reste à réaliser, et précisent que les données peuvent rester au-delà.

- Les prospects sont archivés par `prospect-master.controller.ts`, et les contacts
  par `prospect-master.service.ts` : leurs données restent en base.
- `messaging.module.ts` retire le texte original des messages dont la suppression
  est autorisée et conserve la ligne avec le statut `deleted`. La version distante
  de `main` utilise le marqueur `[deleted]` pour respecter la contrainte de la base.
- `membership.service.ts` change le statut d’un membre lors de son départ ; ce
  changement ne constitue pas un effacement de ses données ou de l’historique.
- `scripts/backup-postgres.mjs` produit une archive PostgreSQL datée et une empreinte
  SHA-256. Le script ne planifie pas les sauvegardes et ne supprime pas les anciennes.
  Les contenus du stockage de fichiers ne sont pas inclus dans cette archive.
- `scripts/verify-postgres-backup.mjs` lit le catalogue de l’archive ; ce contrôle
  seul n’effectue pas de restauration. `docs/operations/BACKUP_RESTORE.md` rapporte
  un exercice de restauration isolé et indique que la planification de production,
  la conservation chiffrée hors compte et la sauvegarde des fichiers restent ouvertes.

Cet examen est limité au dépôt. Il ne prouve pas l’état des sauvegardes ou des tâches
configurées directement chez les hébergeurs. Aucun effacement ni sauvegarde n’a été
exécuté pour cette mise à jour des textes.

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
