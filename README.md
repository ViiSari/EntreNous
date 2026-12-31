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

## v0.6.0 / v0.7.0 — Banque globale et soirée automatique
Les cartes personnelles sur appareil ont été retirées. Toute nouvelle partie tire ses cartes actives dans `entre_nous_cards`, et garde un instantané jusqu'à la fin de la partie. Les anciens fichiers JSON servent uniquement au seed historique et au développement ; modifier les données en production depuis **https://entrenous-five.vercel.app/admin.html**. La page permet l'ajout, la modification et l'activation/désactivation (pas de suppression irréversible) des neuf catégories. Une révision optimiste évite les écrasements concurrents.

L'accès est vérifié côté serveur avec Supabase Auth (e-mail confirmé, autorisé dans `entre_nous_admins` ; liste privée et sans accès client). Pour une nouvelle instance, enregistrer l'adresse de l'administrateur dans cette table via SQL Editor. Les tables ne sont accessibles qu'au rôle serveur. Le lien de connexion nécessite une configuration Auth Site URL et Redirect URLs vers le domaine de production et /admin.html. Aucune adresse personnelle ni clé service_role ne doit être publiée dans le dépôt. Le navigateur conserve seulement un jeton de session temporaire. Les joueurs restent sans compte.

Dans le salon, le présentateur peut distribuer des missions (privées, réussite autodéclarée +50, passage sans pénalité), révéler les missions déjà réussies, lancer un vote (agrégats seulement après clôture, aucun point), ou un défi surprise (joueur désigné, réussite validée +50). Votes de 45 s, défis de 60 s. Le fil rouge alterne votes/défis toutes les 3, 5 ou 10 minutes, aux transitions entre les manches. Les missions sont distribuées au démarrage du fil rouge. Le mode auto enchaîne les six jeux, révèle à la fin du chrono ou lorsque tous ont répondu, puis passe à la manche suivante après 7 s ; pour les mimes et mots interdits le joueur actif juge, sinon le chrono termine la manche. Il nécessite deux joueurs connectés pour lancer un nouveau jeu et progresse quand au moins un participant consulte le salon. L'animateur peut toujours reprendre la main. Aucun service supplémentaire ni APK à réinstaller.

Les votes anonymes affichent uniquement les résultats agrégés ; les choix individuels sont supprimés à la clôture. Dans un très petit groupe, l'anonymat ne peut pas empêcher les déductions à partir du total.

### v0.8.0 — interludes et écran TV
- Les votes, défis et classements demandés pendant une manche sont mis en attente jusqu'à la révélation, dans l'ordre demandé. Le classement cumulatif reste privé au présentateur jusqu'à publication explicite ; les invités ne reçoivent pas les scores hors de cet affichage.
- Les thèmes Nouvel An, famille, anniversaire et amis prérèglent le nombre de manches, le chrono, la fréquence du fil rouge et l'ordre automatique des jeux. Les règles restent ajustables ; l'automatisation est facultative.
- Écran TV : activer depuis le téléphone du présentateur, puis ouvrir /tv.html sur le navigateur de l'écran et saisir code salon + PIN TV. Lecture seule, aucune mission ou réponse secrète, token distinct et révocable. Aucun ordinateur ni réseau Wi-Fi commun requis.

### v0.9.0 — quatre familles et quatorze jeux
Culture générale : quiz, vrai/faux, juste nombre, devinettes. Complicité : qui de nous, même longueur d’onde, tu préfères, me connais-tu vraiment. Bluff et déduction : intrus, vérité ou mensonge, alibi, devine la règle. Créativité : mimes, mots interdits, histoire collective, improvisation, invention probable, meilleure légende, téléphone dessiné, dessin mystère.
Les 168 nouvelles cartes (12 par jeu) sont dans la banque globale Supabase, modifiables depuis l’administration. Téléphone dessiné alterne dessins et descriptions privées dans des chaînes puis les révèle. Dessin mystère synchronise les traits (après chaque trait) et masque le mot aux autres écrans. Les scènes de meilleure légende sont des cartes illustrées par des emojis, modifiables comme texte. Les jeux à rôle secret protègent les données même vis-à-vis du présentateur et de la TV. Les nouveaux jeux s’enchaînent aussi en mode automatique ; l’animateur peut clore une étape.

### v0.9.1 — Devine la règle repensé
À partir de trois joueurs : les groupes tournent à chaque manche. Les enquêteurs s'éloignent réellement ; la table choisit une règle libre à voix basse et un temps de recherche de 30 secondes à 5 minutes. Un membre de la table enregistre la règle, rappelle les enquêteurs, puis lance manuellement le chronomètre. Les questions et hypothèses se font à voix haute ; la table confirme la réussite. Le groupe gagnant reçoit 100 points par membre. La règle reste inaccessible aux enquêteurs (même animateur) et à la TV jusqu'à la fin. Les anciennes cartes de ce mode sont conservées en base, mais ne sont plus utilisées par les nouvelles parties.

### v0.9.2 — Meilleure légende visuelle
Douze images originales embarquées, affichées sur chaque téléphone et la TV pendant la proposition, le vote et le résultat. L’administration globale permet de remplacer ou d’ajouter une carte (JPG, PNG, WebP, MP4 ou WebM, 6 Mio maximum). Pour les clips : 5 à 15 secondes en MP4 H.264 recommandées, lecture en boucle et sans son par défaut. Les imports sont stockés dans un bucket Supabase privé ; les URL signées sont délivrées aux clients autorisés pour la partie ou à l’administrateur. Aucun nouvel APK nécessaire.

### v0.9.3 — Correction de la saisie mobile
Les formulaires de connexion au salon, de réglages et de tous les jeux conservent leurs champs DOM pendant les mises à jour réseau. Le champ actif, le curseur et la composition clavier ne sont plus recréés. Une vraie transition de manche ou d'étape remplace le formulaire afin de respecter les nouveaux droits et consignes. Mise à jour web uniquement ; aucune migration Supabase ni reconstruction de l'APK.
Test UI optionnel : installer Playwright et Chromium, puis `node scripts/test-focus.mjs` (ou définir `CHROMIUM_PATH`).

### v0.9.4 — Arrêt du jeu à tout moment
Le présentateur dispose d'un bouton « Arrêter le jeu » pendant la manche, à l'intermanche et en fin de jeu. Après confirmation, tous les participants reviennent au salon et la TV revient à l'écran d'attente (ou conserve l'animation intermanche en cours). Les scores acquis, le QR, le code, les participants et les animations de soirée sont conservés. La manche inachevée n'attribue pas de points supplémentaires. L'enchaînement automatique des jeux est mis en pause pour permettre au présentateur de choisir la suite.

### v0.9.5 — Packs de cartes et quiz thématiques
- 200 nouvelles cartes Trash : 50 par famille (culture générale, complicité, bluff et déduction, créativité) ; humour cru et situations gênantes, sans modifier la collection classique.
- Ambiance du salon : Classique (par défaut), Trash ou Mélangé. Le présentateur choisit depuis le salon. Filtrage côté serveur, y compris pour l'animateur automatique. Les animations intermanches (missions, votes, défis) gardent leur banque classique ; Devine la règle reste libre.
- Quiz : huit thèmes et Toutes les catégories. 64 nouvelles questions classiques, 40 questions Trash thématiques et classement des 32 questions initiales. Vrai/faux, juste nombre et devinettes conservent leurs formats indépendants. Si un filtre contient moins de cartes que le nombre de manches choisi, la partie utilise uniquement les cartes disponibles, sans doublons.
- Administration : choix du pack et du thème du quiz dans chaque fiche. Les cinq nouvelles cartes de meilleure légende réutilisent des images existantes avec des consignes trash distinctes, modifiables depuis l'administration.

### v0.10.0 — La soirée à la carte
- Quatre jeux : Qui a écrit ça ?, C’est un(e) 10, mais…, Le tribunal de l’absurde et La question à l’envers. 96 nouvelles cartes globales (12 classiques et 12 Trash par jeu).
- Roulette des jeux et vote anonyme du prochain jeu, différé entre les manches. Le choix élu est proposé au présentateur ou lancé par l’animateur automatique à la fin du jeu.
- Jokers individuels consommables une fois par salon (passer, doubler, 50/50) sur quiz, vrai/faux, devinettes et estimations ; 50/50 uniquement quiz et devinettes. Buzzer optionnel sur quiz, vrai/faux et devinettes : priorité au premier signal reçu côté serveur, dix secondes pour répondre.
- Soirée personnalisée : durée, catégories, sélection de jeux, profil visuel, options et animations. Les règles générales (manches, équipes, pack) sont réglées dans le salon. L’automatisme reste pilotable par le présentateur.
- Carnet de souvenirs : jusqu’à 20 résultats créatifs révélés (limite de taille), partage texte et export HTML avec dessins. À partager/exporter avant la fermeture du salon ; pas de stockage permanent de photos ou de vidéos personnelles.
- Thèmes visuels distincts sur les téléphones et la TV. Les salons et l’administration restent privés, aucun nouvel APK requis pour la version WebView connectée.

### v0.10.1 — Roulette synchronisée
- La roulette accepte un salon à un seul joueur : quiz, vrai/faux, juste nombre ou devinettes (selon les cartes du pack). Les jeux sociaux sont filtrés selon leur minimum de participants.
- Avant un jeu tiré au sort ou enchaîné par l'animateur automatique, le serveur réserve le jeu, diffuse une roulette commune, puis lance la première manche après la rotation de 5,5 s et l'annonce de 2,5 s. Le chrono de jeu ne démarre qu'après cette transition.
- Le tirage s'affiche sur les téléphones et la TV. Le présentateur peut l'annuler, les autres départs sont bloqués pendant l'animation et les cartes restent privées jusqu'au lancement. Si le nombre de joueurs devient insuffisant, le tirage est annulé sans lancer de manche.
- Le choix manuel d'un jeu précis reste direct.
