# État de déploiement — Entre Nous
- Projet Supabase dédié : `ddwfyrbtvxywdhthmogz`, organisation ViiSari.
- Migration `entre_nous_rooms` appliquée et validée : RLS, absence d'accès direct aux tables pour anon/authenticated, RPC rate limit testée.
- Edge Function `entre-nous` publiée, avec authentification propre aux salons.
- Projet Vercel : `vii22/entrenous` ; production : https://entrenous-five.vercel.app.
- Configuration publique Supabase et origine HTTPS Android renseignées.
- Le workflow GitHub Actions génère l'APK de test à partir de cette origine.
- La recette multi-téléphones et la signature Android de production restent à valider.
