# État de déploiement — Entre Nous
- Projet Supabase dédié : `ddwfyrbtvxywdhthmogz`, organisation ViiSari.
- Migration `entre_nous_rooms` appliquée et validée : RLS, absence d'accès direct aux tables pour anon/authenticated, RPC rate limit testée.
- Edge Function `entre-nous` : authentification propre aux salons, lecture DB sur /api/health (aucune donnée retournée).
- Projet Vercel : `vii22/entrenous` ; production : https://entrenous-five.vercel.app.
- Workflow Supabase keep-alive : 3 appels par jour (UTC), exécution initiale et contrôle de santé réussis. GitHub peut retarder ou suspendre des workflows inactifs ; surveiller Actions.
- Le conteneur Android 0.3.4 est validé par le propriétaire ; les versions 0.4.0 et 0.5.0 du jeu sont livrées en mises à jour web.
- Cartes personnalisées conservées sur l'appareil, export JSON recommandé ; aucun compte ni nouvelle table publique.
