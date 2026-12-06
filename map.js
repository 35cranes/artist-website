(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));let zone="home",filter="all",mode="all",floats=0;const zones={home:["You are somewhere.","(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧","Click on something. There is no prescribed route."],games:["Playground","(ง •̀_•́)ง","For playing badly, making rules and playing otherwise."],cinema:["Cinema","( •̀ ω •́ )✧","Moving images and performances. No fixed screening schedule."],press:["Copy Shop","φ(．．)","Things that can be reproduced, circulated and rearranged."],artist:["Oh, hello.","(｡•́‿•̀｡)","You encountered an artist. Unfortunately, there is no quest to give you."],meeting:["Meeting Table","ヽ(・∀・)ﾉ","Some things cannot be made alone. There is room for another chair."],field:["Field Notes","( ..)φ","Observations, fragments, writing and unfinished things."],trap:["Oh nooooo!","(╥﹏╥)","You stepped on a mouse glue board. Nothing has been achieved."],boat:["A small boat.","〜(￣▽￣〜)","It does not seem to be going anywhere. You may sit here for a while."]};const categories=["games","cinema","press","meeting","field"];const tags=["all","artworks","writing","gatherings","games","video","performance","publication","research"];function render(){const d=zones[zone];all(".hot").forEach(e=>e.classList.toggle("active",e.dataset.zone===zone));$("#dialog").innerHTML="<small>LOCATION / "+(zone==="home"?"UNKNOWN":zone.toUpperCase())+"</small><h3>"+d[0]+" <b>"+d[1]+"</b></h3><p>"+(zone==="boat"&&floats>1?"You are still here. The boat still is not going anywhere.":d[2])+"</p>"+(zone==="artist"?'<button data-nav="about">↳ about me</button>':zone==="trap"?'<button data-zone="home">↳ unstick yourself</button>':zone==="boat"?'<button data-zone="boat">↳ float a little longer</button> <button data-zone="home">↳ return to land</button>':zone!=="home"?'<button data-zone="home">↳ back to everywhere</button>':"");$("#heading").textContent=categories.includes(zone)?"Archive / "+d[0]:"⊹ An inventory of things";all("[data-mode]").forEach(e=>e.classList.toggle("active",e.dataset.mode===mode));$("#filters").innerHTML=tags.map(t=>'<button data-filter="'+t+'" class="'+(filter===t?"active":"")+'">'+t+'</button>').join("");const rows=window.archive.filter(p=>(!categories.includes(zone)||p.zones.includes(zone))&&(filter==="all"||p.tags.includes(filter))&&(mode==="all"||p.selected));$("#count").textContent=rows.length+" records found";$("#list").innerHTML=rows.map(p=>'<article class="work"><div><a href="projects/'+p.id+'/">'+esc(p.title)+'</a><div>'+esc(p.description.slice(0,145))+(p.description.length>145?"…":"")+'</div></div><div class="meta">'+esc(p.year)+'<br>'+esc(p.tags.join(" / "))+' <b>↗</b></div></article>').join("")||"<p>Nothing filed here yet.</p>";}
function close(){ $("#detail").hidden=true; if(location.hash)history.replaceState(null,"",location.pathname+location.search);}
function go(z){close();zone=z;filter="all";mode="all";floats=z==="boat"?floats+1:0;render()}
function show(html){$("#detail").innerHTML='<button data-close style="float:right" aria-label="Close">×</button>'+html;$("#detail").hidden=false;$("#detail").scrollIntoView({behavior:"smooth",block:"start"})}
function project(){const id=location.hash.slice(9);const p=window.archive.find(x=>x.id===id);if(!p)return;show("<small>ARCHIVE RECORD / "+esc(p.id)+"</small><h2>"+esc(p.title)+"</h2><p>"+esc(p.year+" / "+p.tags.join(" / "))+"</p><p>"+esc(p.description)+"</p><p>"+esc(p.credit)+"</p>"+p.links.map((l,i)=>'<p><a href="'+esc(l)+'" target="_blank" rel="noopener">↗ Watch video '+(i+1)+'</a></p>').join("")+"<p><small>Further documentation will be added.</small></p>")}
function nav(n){close();if(n==="home"){go("home");window.scrollTo({top:0,behavior:"smooth"})}else if(n==="works"||n==="writing"){go("home");filter=n==="works"?"artworks":"writing";render();$("#works").scrollIntoView({behavior:"smooth"})}else if(n==="about"){show('<h2>About ♡</h2><p>erica zhān (she/they) is a Chinese interdisciplinary artist and writer working across performance, moving image, experimental writing and socially engaged practices. Their work interrogates professionalism, competition, regulation and vulnerability through play, humor and irony.</p><p>They graduated from the MA program in Visual and Critical Studies at the School of the Art Institute of Chicago.</p><p><a href="mailto:ericajingyizhan@gmail.com">ericajingyizhan@gmail.com</a></p>')}else if(n==="guestbook"){guestbook()}}


const guestURL="https://qiedvzkdlbaudchtrhtu.supabase.co/rest/v1/guestbook";
const guestKey="sb_publishable_L9Saj_XmVAXlM4gMF0mRDQ_ImNqQ6e6";
async function guestRequest(query="",options={}){
 const response=await fetch(guestURL+query,{...options,headers:{apikey:guestKey,"Content-Type":"application/json",...(options.headers||{})}});
 if(!response.ok)throw new Error("Guestbook HTTP "+response.status);
 return response;
}
function guestbook(){
 show('<h2>Guestbook ♡</h2><p>You were here. Leave a little trace. ₍ᐢ. ̫.ᐢ₎</p><form id="guest-form"><label for="guest-name">Your name (or an invented one)</label><input id="guest-name" maxlength="50" placeholder="anonymous" style="display:block;width:100%;font:inherit;color:inherit;background:transparent;border:1px solid var(--p);padding:8px;margin:5px 0 12px"><label for="note">Your message</label><textarea id="note" rows="4" maxlength="1000" required placeholder="Something you would like to leave behind..."></textarea><div hidden aria-hidden="true"><input id="guest-trap" tabindex="-1" autocomplete="off"></div><button type="submit" data-note>↳ leave a trace ✳</button><p><small>Messages are public. Please do not include private information.</small></p><p id="guest-status" role="status"></p></form><div style="border-top:1px dotted var(--p);padding-top:12px"><small id="guest-count">TRACES LEFT BEHIND</small><div id="guest-notes" aria-live="polite">Loading traces...</div><button id="guest-more" type="button" hidden>↳ more traces</button></div>');
 const form=$("#guest-form");form.addEventListener("submit",e=>{e.preventDefault();submitNote(form.querySelector("[data-note]"))});
 const list=$("#guest-notes");let offset=0;const more=$("#guest-more");more.addEventListener("click",()=>loadNotes(list,offset,more).then(n=>{offset+=n}));loadNotes(list,0,more).then(n=>{offset=n});
}
async function loadNotes(list,offset,more){
 more.disabled=true;
 try{
 const response=await guestRequest("?select=id,name,message,created_at&order=created_at.desc,id.desc&offset="+offset+"&limit=50",{headers:{Prefer:"count=exact"}});
 const rows=await response.json();
 if(!list.isConnected)return 0;
 if(offset===0)list.replaceChildren();
 const total=response.headers.get("content-range")?.split("/")[1];
 const label=$("#guest-count");if(label)label.textContent="TRACES LEFT BEHIND"+(total&&total!=="*"?" / "+total:"");
 if(!rows.length&&offset===0)list.textContent="No traces yet. Be the first? ♡";
 for(const note of rows){
 const item=document.createElement("article");item.style.cssText="padding:12px 0;border-bottom:1px dotted var(--p)";
 const title=document.createElement("small");title.textContent=note.name+" / "+new Date(note.created_at).toISOString().slice(0,10).replace(/-/g,".");
 const msg=document.createElement("p");msg.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0";msg.textContent=note.message;item.append(title,msg);list.append(item);
 }
 more.hidden=rows.length<50||(total&&total!=="*"&&offset+rows.length>=Number(total));return rows.length;
 }catch(e){if(list.isConnected){if(offset===0)list.textContent="Could not load traces. Please reopen the guestbook to try again.";else more.textContent="↳ retry loading traces";}return 0;}finally{more.disabled=false;}
}
async function submitNote(button){
 const form=button.closest("form");if(!form||button.disabled||!form.reportValidity())return;
 const name=form.querySelector("#guest-name").value.trim()||"anonymous",message=form.querySelector("#note").value.trim(),status=form.querySelector("#guest-status");
 if(!message){status.textContent="Please leave a little message.";return}
 if(form.querySelector("#guest-trap").value)return;
 button.disabled=true;status.textContent="Leaving your trace...";
 try{
 await guestRequest("",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({name,message})});
 if(form.isConnected&&!$("#detail").hidden){guestbook();$("#guest-status").textContent="Your trace is here. ♡"}
 }catch(e){if(form.isConnected)status.textContent="Could not save your message. Please try again.";}finally{button.disabled=false;}
}

function act(t){if(t.dataset.zone)go(t.dataset.zone);else if(t.dataset.filter){filter=t.dataset.filter;render()}else if(t.dataset.mode){mode=t.dataset.mode;render()}else if(t.dataset.nav)nav(t.dataset.nav);else if(t.hasAttribute("data-close"))close();}
document.addEventListener("click",e=>{const t=e.target.closest("[data-zone],[data-filter],[data-mode],[data-nav],[data-close],[data-note]");if(t)act(t)});document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".hot")){e.preventDefault();act(e.target)}});window.addEventListener("hashchange",()=>{if(location.hash.startsWith("#project/"))project();else $("#detail").hidden=true});render();if(location.hash.startsWith("#project/"))project();})();