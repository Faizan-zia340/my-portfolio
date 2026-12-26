import crypto from "crypto"
const token=()=>process.env.BLOB_READ_WRITE_TOKEN
export const configured=()=>Boolean(token()&&process.env.ADMIN_PASSWORD_HASH&&process.env.ADMIN_SESSION_SECRET)
const headers=()=>({authorization:`Bearer ${token()}`,"x-api-version":"10"})
async function blob(path,opts={}){const r=await fetch(`https://blob.vercel-storage.com${path}`,{...opts,headers:{...headers(),...opts.headers},cache:"no-store"});if(!r.ok)throw new Error(`Storage ${r.status}`);return r}
export async function putRecord(kind,rec){await blob(`/?pathname=${encodeURIComponent(`${kind}/${rec.id}.json`)}`,{method:"PUT",headers:{access:"private","x-content-type":"application/json","x-allow-overwrite":"1","x-cache-control-max-age":"0"},body:JSON.stringify(rec)})}
export async function listRecords(kind){const r=await blob(`/?prefix=${kind}/&limit=1000`);const {blobs=[]}=await r.json();const out=[];for(const b of blobs){try{const x=await fetch(b.url,{headers:headers(),cache:"no-store"});if(x.ok)out.push(await x.json())}catch{}}return out.sort((a,b)=>b.createdAt-a.createdAt)}
export async function deleteRecord(kind,id){await blob("/",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({urls:[`${kind}/${id}.json`]})}).catch(()=>{})}
export const clean=(v,n)=>String(v||"").trim().slice(0,n)
export const validEmail=v=>/^\S+@\S+\.\S+$/.test(v)
export function spam(req,body){if(body.website)return true;const text=Object.values(body).join(" ");return (text.match(/https?:\/\//gi)||[]).length>2}
const hits=new Map()
export function rate(req,key,limit=5){const ip=req.headers.get("x-forwarded-for")?.split(",")[0]||"local",k=key+ip,now=Date.now(),a=(hits.get(k)||[]).filter(t=>now-t<3600000);a.push(now);hits.set(k,a);return a.length<=limit}
export function checkPassword(p){const [salt,hash]=String(process.env.ADMIN_PASSWORD_HASH||"").split(":");if(!salt||!hash)return false;const got=crypto.scryptSync(String(p||""),salt,64);return crypto.timingSafeEqual(got,Buffer.from(hash,"hex"))}
const sign=v=>crypto.createHmac("sha256",process.env.ADMIN_SESSION_SECRET).update(v).digest("hex")
export const sessionCookie=()=>{const exp=String(Date.now()+86400000);return `${exp}.${sign(exp)}`}
export function isAdmin(req){const c=req.headers.get("cookie")||"",v=c.match(/portfolio_admin=([^;]+)/)?.[1];if(!v||!configured())return false;const [exp,sig]=v.split(".");return Number(exp)>Date.now()&&sig?.length===64&&crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(sign(exp)))}
export const setupError=()=>Response.json({error:"Reviews setup pending. Storage or admin login is not configured yet."},{status:503})
