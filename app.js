const $=id=>document.getElementById(id);
const root=document.documentElement;
const saved=JSON.parse(localStorage.getItem("svitlo-settings")||"null");
const API_BASE=(window.SVITLO_CONFIG&&window.SVITLO_CONFIG.apiBase)||"";
function showDashboard(q){$("setup").classList.add("hidden");$("dashboard").classList.remove("hidden");$("queueLabel").textContent="Очередь "+q;$("checkedAt").textContent="не выполнялась";}
function showSetup(){ $("dashboard").classList.add("hidden");$("setup").classList.remove("hidden"); if(saved)$("queue").value=saved.queue; }
function showApiState(kind,message){
 const badge=$("apiBadge"); badge.textContent=kind==="ok"?"Подключён":kind==="error"?"Ошибка":"Не подключён";
 badge.style.color=kind==="ok"?"var(--green)":kind==="error"?"var(--red)":"var(--warn)";
 $("apiMessage").textContent=message;
}
async function refresh(){
 if(!saved)return;
 if(!API_BASE){showApiState("off","Сервер ещё не настроен. Официальный источник не опрашивается, поэтому расписание и состояние света не подтверждены.");return;}
 const b=$("refreshBtn");b.disabled=true;b.textContent="Проверяем…";
 try{
   const url=new URL("/api/status",API_BASE);
   url.searchParams.set("city",saved.city);
   url.searchParams.set("queue",saved.queue);
   const r=await fetch(url.toString(),{headers:{"Accept":"application/json"},cache:"no-store"});
   const data=await r.json();
   if(!r.ok||!data||data.status!=="ok"||!Array.isArray(data.events)){
     showApiState("error",data?.message||"Сервер не вернул подтверждённое расписание.");
   }else{
     showApiState("ok","Данные получены от подключённого источника. Время проверки: "+new Date().toLocaleString("ru-RU",{timeZone:"Europe/Kyiv"}));
     $("checkedAt").textContent=new Date().toLocaleString("ru-RU",{timeZone:"Europe/Kyiv"});
     // Do not infer current grid state until the source adapter provides verified event data.
   }
 }catch(e){showApiState("error","Не удалось связаться с сервером. Проверь интернет или настройки API.");}
 finally{b.disabled=false;b.textContent="Проверить данные";}
}
if(localStorage.getItem("svitlo-theme")==="light")root.classList.add("light");
$("themeBtn").addEventListener("click",()=>{root.classList.toggle("light");localStorage.setItem("svitlo-theme",root.classList.contains("light")?"light":"dark")});
$("saveBtn").addEventListener("click",()=>{const q=$("queue").value;if(!q){$("queue").focus();return}localStorage.setItem("svitlo-settings",JSON.stringify({city:"Черкассы",queue:q}));location.reload()});
$("editBtn").addEventListener("click",showSetup);
$("refreshBtn")?.addEventListener("click",refresh);
if(saved){showDashboard(saved.queue);refresh();}
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
