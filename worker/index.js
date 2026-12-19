const ALLOWED_ORIGIN = "https://kaiser-bitcoi.github.io";
const headersFor = origin => ({
  "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Password",
  "Content-Type": "application/json; charset=utf-8",
  "Vary": "Origin"
});
const EMPTY = [];
export default {
 async fetch(request, env) {
  const origin=request.headers.get("Origin")||"";
  const h=headersFor(origin);
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:h});
  if(origin!==ALLOWED_ORIGIN && origin!=="http://localhost:8788") return json({error:"Nguồn truy cập không được phép."},403,h);
  const path=new URL(request.url).pathname;
  if(path==="/knowledge" && request.method==="GET"){
   try { const raw=await env.KNOWLEDGE_KV.get("knowledge"); return json({items:raw?JSON.parse(raw):EMPTY},200,h); }
   catch { return json({error:"Không đọc được kho tài liệu."},500,h); }
  }
  if(path==="/admin/upload" && request.method==="POST"){
   if(!env.ADMIN_PASSWORD) return json({error:"Máy chủ chưa cấu hình mật khẩu quản trị."},503,h);
   if(request.headers.get("X-Admin-Password")!==env.ADMIN_PASSWORD) return json({error:"Mật khẩu quản trị không đúng."},401,h);
   try {
    const body=await request.json();
    if(!Array.isArray(body.items) || body.items.length>500) return json({error:"Tệp dữ liệu không đúng định dạng hoặc có quá nhiều mục."},400,h);
    const clean=body.items.map(x=>({keywords:Array.isArray(x.keywords)?x.keywords.map(String).filter(Boolean).slice(0,30):[],answer:String(x.answer||"").trim().slice(0,12000)})).filter(x=>x.keywords.length&&x.answer);
    if(!clean.length) return json({error:"Không có mục kiến thức hợp lệ."},400,h);
    await env.KNOWLEDGE_KV.put("knowledge",JSON.stringify(clean));
    return json({ok:true,count:clean.length},200,h);
   } catch { return json({error:"Không đọc được tệp JSON."},400,h); }
  }
  if(path==="/admin/clear" && request.method==="POST"){
   if(!env.ADMIN_PASSWORD || request.headers.get("X-Admin-Password")!==env.ADMIN_PASSWORD) return json({error:"Không được phép."},401,h);
   await env.KNOWLEDGE_KV.delete("knowledge"); return json({ok:true},200,h);
  }
  return json({error:"Không tìm thấy endpoint."},404,h);
 }
};
function json(data,status,headers){return new Response(JSON.stringify(data),{status,headers});}
