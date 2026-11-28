import {topics,steps,choose,exportRecord} from "./guide.mjs";
const $=id=>document.getElementById(id);
let record={}, busy=false, generation=0;
function button(text,fn){const b=document.createElement("button");b.type="button";b.textContent=text;b.addEventListener("click",fn);return b}
function message(who,text){const el=document.createElement("div");el.className="bubble"+(who==="You"?" user":"");const label=document.createElement("strong");label.textContent=who;el.append(label,document.createTextNode(text));$("messages").append(el);$("messages").scrollTop=$("messages").scrollHeight}
function render(){const count=Object.keys(record).length;$("progress").style.width=(count/steps.length*100)+"%";$("progressText").textContent=count+" of "+steps.length+" fields";$("fields").replaceChildren();for(const s of steps){const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=s.label;dd.textContent=record[s.key]||"Not selected";$("fields").append(dt,dd)}$("export").disabled=count!==steps.length}
function showMenu(){const a=$("actions");a.replaceChildren(button("Practice a report",start),...Object.keys(topics).slice(0,3).map(t=>button(t,()=>topic(t))))}
function topic(t){message("You",t);message("Guide",topics[t]);}
function next(){const s=steps.find(s=>!Object.hasOwn(record,s.key));if(!s){message("Guide","Practice report complete. Review the fictional fields and export the JSON if you wish. No report was submitted. A suspected event does not establish causation.");showMenu();return}message("Guide",s.prompt);$("actions").replaceChildren(...s.options.map(v=>button(v,()=>{record=choose(record,s.key,v);message("You",v);render();next()})))}
function start(){record={};render();message("You","Practice a fictional report");next()}
function reset(){generation++;record={};$("messages").replaceChildren();message("Guide","Welcome. Choose a topic or practice an entirely fictional adverse drug reaction report. Please do not enter personal information.");showMenu();render()}
$("topics").append(button("Practice report",start),...Object.keys(topics).map(t=>button(t,()=>topic(t))));
$("reset").addEventListener("click",reset);
$("export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(exportRecord(record),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="fictional-adr-practice.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
async function ask(){const q=$("question").value.trim();if(!q||busy)return;busy=true;const g=generation;$("ask").disabled=true;$("question").value="";message("You",q);try{const r=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q}),signal:AbortSignal.timeout(65000)});const data=await r.json();if(g===generation)message("Local AI",r.ok?data.answer:data.error||"Local model unavailable.")}catch{if(g===generation)message("Guide","Local model unavailable. Check that Ollama is running and the model is installed.")}finally{busy=false;$("ask").disabled=false}}
if(["127.0.0.1","localhost"].includes(location.hostname)){fetch("/api/status",{signal:AbortSignal.timeout(3000)}).then(r=>r.ok?r.json():null).then(d=>{if(d?.local_ai===true){$("mode").textContent="Local AI + guide";$("local").hidden=false}}).catch(()=>{});}
$("ask").addEventListener("click",ask);$("question").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();ask()}});
reset();
