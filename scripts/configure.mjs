import fs from 'node:fs/promises';
const [supabaseUrl,publishableKey,webUrl]=process.argv.slice(2);
if(!supabaseUrl||!publishableKey||!webUrl){console.error('Usage: npm run configure -- https://<ref>.supabase.co <publishable-key> https://<project>.vercel.app');process.exit(1)}
function httpsOrigin(s){const u=new URL(s);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('URL HTTPS d’origine requise');return u.origin}
const backend=httpsOrigin(supabaseUrl),origin=httpsOrigin(webUrl);
if(!publishableKey.startsWith('sb_publishable_'))throw Error('Utiliser uniquement la clé publique sb_publishable_ ; aucune clé secrète ni service_role.');
await fs.writeFile(new URL('../public/config.js',import.meta.url),'window.ENTRE_NOUS_CONFIG = Object.freeze('+JSON.stringify({apiBase:backend+'/functions/v1/entre-nous',publishableKey})+');\n');
await fs.writeFile(new URL('../supabase/functions/entre-nous/origin.js',import.meta.url),'export const WEB_ORIGIN = '+JSON.stringify(origin)+';\n');
console.log('Configuration publique enregistrée. Aucun secret serveur.');
