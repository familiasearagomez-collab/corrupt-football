function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}})}
function code(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function token(){return crypto.randomUUID()+crypto.randomUUID().replaceAll("-","")}
export async function onRequest({request,env,params}){
 if(!env.DB)return json({error:"Falta configurar la base de datos D1 (binding DB)."},503);
 const raw=params.path||"";const parts=(Array.isArray(raw)?raw:String(raw).split("/")).filter(Boolean);const method=request.method;
 try{
  if(parts.length===1&&parts[0]==="rooms"&&method==="POST"){
   const b=await request.json();if(!b.clubName||!b.manager||!b.state)return json({error:"Faltan datos del club."},400);
   let id=code();for(let i=0;i<5;i++){const exists=await env.DB.prepare("SELECT code FROM rooms WHERE code=?").bind(id).first();if(!exists)break;id=code();}
   const t=token();await env.DB.prepare("INSERT INTO rooms(code,state_json,host_token,created_at) VALUES(?,?,?,?)").bind(id,JSON.stringify(b.state),t,new Date().toISOString()).run();
   await env.DB.prepare("INSERT INTO players(room_code,token,name,joined_at) VALUES(?,?,?,?)").bind(id,t,b.manager,new Date().toISOString()).run();
   return json({code:id,token:t});
  }
  if(parts.length===2&&parts[0]==="rooms"&&parts[1]&&method==="GET"){
   const row=await env.DB.prepare("SELECT state_json FROM rooms WHERE code=?").bind(parts[1].toUpperCase()).first();if(!row)return json({error:"Partida no encontrada."},404);
   return json({state:JSON.parse(row.state_json)});
  }
  if(parts.length===3&&parts[0]==="rooms"&&parts[2]==="join"&&method==="POST"){
   const id=parts[1].toUpperCase(),b=await request.json();const room=await env.DB.prepare("SELECT state_json FROM rooms WHERE code=?").bind(id).first();if(!room)return json({error:"Código incorrecto."},404);
   const t=token();await env.DB.prepare("INSERT INTO players(room_code,token,name,joined_at) VALUES(?,?,?,?)").bind(id,t,(b.name||"Jugador").slice(0,32),new Date().toISOString()).run();
   return json({token:t,state:JSON.parse(room.state_json)});
  }
  if(parts.length===3&&parts[0]==="rooms"&&parts[2]==="state"&&method==="PUT"){
   const id=parts[1].toUpperCase(),b=await request.json();if(!b.token||!b.state)return json({error:"Faltan datos."},400);
   const player=await env.DB.prepare("SELECT token FROM players WHERE room_code=? AND token=?").bind(id,b.token).first();if(!player)return json({error:"No autorizado."},403);
   const room=await env.DB.prepare("SELECT host_token FROM rooms WHERE code=?").bind(id).first();if(!room)return json({error:"Partida no encontrada."},404);
   if(room.host_token!==b.token)return json({error:"Solo el creador puede guardar el estado compartido."},403);
   await env.DB.prepare("UPDATE rooms SET state_json=? WHERE code=?").bind(JSON.stringify(b.state),id).run();return json({ok:true});
  }
  return json({error:"Ruta no encontrada."},404);
 }catch(e){return json({error:"Error del servidor: "+e.message},500)}
}