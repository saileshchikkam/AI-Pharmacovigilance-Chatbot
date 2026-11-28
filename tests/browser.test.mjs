import test from "node:test";
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {spawn} from "node:child_process";
import {readFile} from "node:fs/promises";
const base="http://127.0.0.1:7860";
test("desktop and mobile browser journeys; HTTP safety", {timeout:90000}, async()=>{
 const server=spawn("python",["AI_PHARMACOVIGILENCE_CHATBOT.py"],{stdio:"ignore"});
 let browser;
 try{
  let ready=false;for(let i=0;i<50;i++){try{if((await fetch(base+"/api/status")).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}
  assert.ok(ready,"local server ready");
  const forbidden=await fetch(base+"/api/ask",{method:"POST",headers:{"Content-Type":"application/json","Origin":"https://invalid.example"},body:'{"question":"hello"}'});
  assert.equal(forbidden.status,403);
  const emergency=await fetch(base+"/api/ask",{method:"POST",headers:{"Content-Type":"application/json","Origin":base},body:JSON.stringify({question:"difficulty breathing"})});
  assert.equal(emergency.status,200);assert.match((await emergency.json()).answer,/emergency/);
  browser=await chromium.launch({headless:true});
  for(const width of [1440,390]){
   const page=await browser.newPage({viewport:{width,height:900},acceptDownloads:true});
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base);await page.getByRole("heading",{name:"Safety assistant"}).waitFor();
   await page.getByRole("button",{name:"Practice report",exact:true}).click();
   for(const name of ["Example medicine A","Skin rash","Next day","Recovered"])await page.getByRole("button",{name,exact:true}).click();
   assert.equal(await page.locator("#progressText").textContent(),"4 of 4 fields");
   const [download]=await Promise.all([page.waitForEvent("download"),page.locator("#export").click()]);
   const data=JSON.parse(await readFile(await download.path(),"utf8"));
   assert.equal(data.synthetic,true);assert.equal(data.submitted,false);assert.equal(data.fields.reaction,"Skin rash");
   await page.locator("#reset").click();assert.equal(await page.locator("#progressText").textContent(),"0 of 4 fields");assert.ok(await page.locator("#export").isDisabled());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"no horizontal overflow");
   assert.deepEqual(errors,[]);await page.close();
  }
 }finally{await browser?.close();server.kill()}
});
