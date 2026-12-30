# État de déploiement — Entre Nous
- Projet Supabase dédié : `ddwfyrbtvxywdhthmogz`, organisation ViiSari.
- Migration `entre_nous_rooms` appliquée et validée : RLS, absence d'accès
  direct aux tables pour anon/authenticated, RPC rate limit testée.
- Projet Vercel : `vii22/entrenous`. L'adresse de production exacte doit
  être confirmée avant de générer la configuration publique et de publier
  l'Edge Function CORS.
- Le dépôt peut être importé dans Vercel; tant que la configuration publique
  n'est pas renseignée, l'application indique que le backend n'est pas configuré.
