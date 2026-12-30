const ADMIN_MODES=[...GAME_SEQUENCE,...Object.keys(SOCIAL_NAMES),...PARTY_MODES];
async function guardAdmin(req,env){const auth=req.headers.get('authorization')||'';if(!/^Bearer [A-Za-z0-9._-]{20,8192}$/.test(auth))throw fail(401,'Connexion administrateur requise.');const user=await env.DB.authUser(auth.slice(7));if(!user?.email||!user.email_confirmed_at||user.is_anonymous||!await env.DB.isAdmin(user.email))throw fail(403,'Accès administrateur refusé.');return user}
async function adminRoute(req,env,path,url,origin,t){
 if(req.method==='POST'&&path==='/api/admin/magic'){const b=await jsonBody(req),email=String(b.email||'').trim().toLowerCase();if(email.length>254||!await env.DB.isAdmin(email))throw fail(403,'Accès administrateur refusé.');await rate(env,req,'admin-login',t);if(!await env.DB.sendMagic(email,origin+'/admin.html'))throw fail(429,'Envoi impossible. Vérifie la configuration Auth ou réessaie plus tard.');return json({ok:true})}
 await guardAdmin(req,env);
 if(req.method==='GET'&&path==='/api/admin/cards'){const mode=url.searchParams.get('mode');if(!ADMIN_MODES.includes(mode))throw fail(400,'Mode inconnu.');return json({cards:await env.DB.listCards(mode)})}
 if(req.method==='POST'&&path==='/api/admin/cards'){const b=await jsonBody(req);if(!ADMIN_MODES.includes(b.mode))throw fail(400,'Mode inconnu.');let card;try{card=validateCard(b.mode,b.card)}catch(e){throw fail(400,e.message)}
 if(b.id===undefined){if((await env.DB.listCards(b.mode)).length>=500)throw fail(409,'Limite de 500 cartes par mode.');return json({card:await env.DB.addCard(b.mode,card,b.active!==false)},201)}
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(b.id)||!Number.isSafeInteger(b.revision)||b.revision<0||typeof b.active!=='boolean')throw fail(400,'Carte ou révision invalide.');const existing=(await env.DB.listCards(b.mode)).find(x=>x.id===b.id);if(!existing)throw fail(404,'Carte introuvable dans ce mode.');const updated=await env.DB.updateCard(b.id,b.revision,card,b.active);if(!updated)throw fail(409,'Cette carte a changé. Recharge les données.');return json({card:updated})}
 throw fail(404,'Page introuvable.');
}
