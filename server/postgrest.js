// Server-only REST access. A privileged key must never be shipped to the guest UI.
export class SupabaseRepository {
  constructor(url,key,fetcher=fetch){if(!url||!key)throw new Error('Supabase backend non configuré');this.url=url.replace(/\/$/,'')+'/rest/v1/';this.key=key;this.fetcher=fetcher}
  async call(path,method='GET',body,prefer){const headers={apikey:this.key,'content-type':'application/json'};if(this.key.startsWith('eyJ'))headers.authorization='Bearer '+this.key;if(prefer)headers.prefer=prefer;const r=await this.fetcher(this.url+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw new Error('Échec Data API : '+r.status);const s=await r.text();return s?JSON.parse(s):null}
  async ping(){await this.call('entre_nous_rooms?select=code&limit=1');return true}
  async getRoom(code,t){const arr=await this.call('entre_nous_rooms?select=rev,data&code=eq.'+encodeURIComponent(code)+'&expires_at=gt.'+t);return arr[0]||null}
  async insertRoom(code,expires,data){const arr=await this.call('entre_nous_rooms?on_conflict=code','POST',{code,rev:0,expires_at:expires,data},'resolution=ignore-duplicates,return=representation');return arr.length>0}
  async updateRoom(code,rev,expires,data){const arr=await this.call('entre_nous_rooms?code=eq.'+encodeURIComponent(code)+'&rev=eq.'+rev,'PATCH',{rev:Number(rev)+1,expires_at:expires,data},'return=representation');return arr.length>0}
  async deleteRoom(code,rev){const arr=await this.call('entre_nous_rooms?code=eq.'+encodeURIComponent(code)+'&rev=eq.'+rev,'DELETE',undefined,'return=representation');return arr.length>0}
  async cleanup(t){await Promise.all([this.call('entre_nous_rooms?expires_at=lte.'+t,'DELETE',undefined,'return=minimal'),this.call('entre_nous_rate_limits?expires_at=lte.'+t,'DELETE',undefined,'return=minimal')])}
  async incrementRate(key,expires){const count=await this.call('rpc/entre_nous_rate_increment','POST',{p_key:key,p_expires_at:expires});return Number(count)}
}
