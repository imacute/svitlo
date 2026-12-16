/**
 * Svitlo API — Cloudflare Worker starter.
 * IMPORTANT: This Worker deliberately returns "source_not_integrated".
 * Do not replace it with guessed schedules. Implement and validate the official
 * Cherkasyoblenergo adapter before returning status:"ok".
 */
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...cors}})}
export default {
 async fetch(request,env){
  if(request.method==="OPTIONS")return new Response(null,{headers:cors});
  const url=new URL(request.url);
  if(url.pathname==="/api/health")return json({ok:true,service:"svitlo-api",version:"0.2",timezone:"Europe/Kyiv"});
  if(url.pathname==="/api/status"&&request.method==="GET"){
    const city=url.searchParams.get("city");
    const queue=url.searchParams.get("queue");
    if(city!=="Черкассы"||!/^([1-6])\\.([1-2])$/.test(queue||""))return json({status:"error",message:"Неподдерживаемый город или очередь."},400);
    return json({
      status:"unavailable",
      code:"source_not_integrated",
      city,queue,
      operator:"АТ «Черкасиобленерго»",
      events:[],
      message:"Официальный источник пока не подключён к автоматическому адаптеру. График не подтверждён; проверьте данные на сайте оператора.",
      officialUrl:"https://www.cherkasyoblenergo.com/off",
      checkedAt:new Date().toISOString()
    },503);
  }
  return json({error:"not_found"},404);
 }
};
