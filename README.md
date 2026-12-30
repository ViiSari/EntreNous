# Entre Nous — v0.3.4 | migration Supabase + Vercel

Pack indépendant de ChatGPT Sites. Les quatre jeux, équipes, scores, chrono,
validation des invités, QR privé, code à 4 chiffres, transfert de présentation,
reconnexion et verrouillage sont conservés. Les règles et les bonnes réponses
restent côté serveur. Les mises à jour sont obtenues par sondage toutes les
1,8 secondes comme précédemment, et non par WebSocket Supabase Realtime.

## Architecture
- Vercel : contenu public web dans public/, installable PWA.
- Supabase Edge Function entre-nous : API du jeu et contrôle des accès via
  jetons de session aléatoires. La vérification JWT Supabase est désactivée
  uniquement pour cette fonction, car elle a sa propre logique d'autorisation.
- PostgreSQL : tables dédiées, RLS activée, aucun droit direct anon/authenticated.
  Les accès à la DB se font avec une clé secrète injectée dans l'Edge Function,
  jamais dans le navigateur ni les sources de l'APK. Verrouillage optimiste
  par révision pour les actions concurrentes.
- Android : projet android/ qui cible le domaine indépendant configuré.

## Déploiement
1. Créer un projet Supabase UNIQUEMENT pour Entre Nous, dans l'organisation choisie,
   en vérifiant le coût et la disponibilité. Ne pas utiliser une base d'autres projets.
2. Créer le projet Vercel "entre-nous" dans l'espace personnel. Si une permission
   d'intégration manque, le créer dans le tableau de bord ou par la CLI authentifiée
   sur le compte concerné. Framework Other, répertoire de sortie public, pas de build.
3. Noter l'URL de projet Supabase, sa clé PUBLIQUE sb_publishable_... et le vrai
   domaine de production Vercel. Ne jamais récupérer ou transmettre une clé secrète
   au frontend. Exécuter depuis ce pack :
   ```
   npm run configure -- https://<ref>.supabase.co <sb_publishable_...> https://<projet>.vercel.app
   npm test
   ```
   Le script configure public/config.js et supabase/functions/entre-nous/origin.js.
   Pour une prévisualisation sur une autre URL, il faut autoriser spécifiquement
   cette origine ; l'API ne permet pas de CORS wildcard.
4. Appliquer le SQL de supabase/migrations/20261230000000_entre_nous_rooms.sql
   dans la base neuve. Vérifier RLS et les privilèges (les clients anon/authenticated
   ne doivent pas pouvoir lire ou modifier ces tables).
5. Depuis un environnement avec Supabase CLI authentifiée, vérifier le projet lié
   (ref du projet dédié), puis déployer le dossier supabase/functions/entre-nous
   via Supabase Edge Functions, avec verify_jwt=false (voir supabase/config.toml).
   Le runtime reçoit SUPABASE_URL et les clés serveur via ses secrets de plateforme.
   Pour clés modernes, SUPABASE_SECRET_KEYS.default est utilisé, avec fallback sur
   SUPABASE_SERVICE_ROLE_KEY. Si nécessaire, ENTRE_NOUS_SERVER_KEY peut être
   défini en tant que secret de fonction, jamais dans le code.
6. Déployer la racine du pack sur Vercel avec vercel.json (sortie public).
   Ne pas activer d'accès authentifié obligatoire sur l'URL de production ;
   les salons eux-mêmes sont protégés par l'API.
7. Tester deux téléphones sur deux connexions différentes, création, demandes
   d'accès, QR, scores et transfert. Tester la route de santé de l'Edge Function
   /api/health (ceci seul ne vérifie pas les écritures DB).
8. Compiler l'application Android avec le même domaine Vercel (voir android/README.md).

## État de cette livraison
Les sources sont préparées et les tests de jeu et d'adaptateur PostgREST sont
validés localement. Les identifiants réels sont laissés à configurer ; aucune
migration n'a été exécutée sur une base d'un autre projet. La base réelle,
le déploiement Vercel et la compilation APK nécessitent les accès/outils
appropriés. Les anciennes rooms éphémères ChatGPT Sites ne sont pas migrées ;
les jeux et comportements sont repris, pas les sessions en cours.

## Tests
Node 22+ (SQLite intégré à Node pour simuler le stockage).
Pas de dépendance npm externe requise par les tests ou le bundle.
`npm test` : tests du moteur, confidentialité, droits, QR, scores, données
de session, et protocoles de l'adaptateur PostgREST.

## APK GitHub Actions
Le workflow `.github/workflows/android-debug.yml` compile un APK debug sur
un runner GitHub, avec SDK Android. Il se lance automatiquement lorsque le
fichier `android/production-origin.txt` est ajouté ou modifié sur main.
Il peut aussi être lancé manuellement depuis Actions → Build Android APK,
avec l'origine HTTPS exacte du site de production. L'artefact APK est
téléchargeable après un build réussi. Pour une release durable, il faudra
une signature de production ; ne jamais publier une clé privée de signature.

## v0.4.0 — Mes questions
Depuis l'accueil ou le salon, ouvrir **Mes questions**, choisir un mode, puis ajouter une carte. Les cartes sont stockées sur le téléphone (100 par mode), modifiables et supprimables. Exporter le JSON pour le sauvegarder ou le partager ; importer fusionne les cartes sans doublons. Lors du lancement d'un jeu, choisir cartes Entre Nous, mélange (jusqu'à la moitié de cartes personnelles), ou mes cartes uniquement. Seul le présentateur choisit le paquet et seules les cartes tirées sont stockées dans le salon temporaire ; les réponses restent cachées jusqu'à la révélation (l'auteur d'une carte connaît évidemment sa réponse). Une partie avec moins de cartes que de manches s'arrête après la dernière carte.

Le workflow GitHub Actions **Supabase keep-alive** vérifie l'API et effectue une réelle lecture PostgreSQL toutes les huit heures. Il n'expose aucune donnée et n'utilise aucun secret dans le dépôt. La planification GitHub et la disponibilité de l'offre gratuite ne constituent pas une garantie de disponibilité permanente.

## v0.5.0 — Six modes de jeu
- **Le juste nombre** : chacun saisit un nombre ; la réponse la plus proche de la valeur exacte remporte 100 points. En cas d'égalité, les joueurs à égalité gagnent chacun 100 points. La bonne valeur n'est révélée qu'en fin de manche.
- **Devinettes** : énigmes et logique, quatre propositions.
- Les six modes acceptent les cartes personnelles, les imports/exports et les trois sources de contenu.
- L'APK déjà installé charge cette interface depuis Vercel : aucune réinstallation nécessaire. La version native du conteneur reste 0.3.4 ; la version du jeu affichée dans l'application est 0.5.0.
