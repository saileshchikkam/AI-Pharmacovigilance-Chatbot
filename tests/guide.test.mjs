import test from "node:test";
import assert from "node:assert/strict";
import {steps,choose,exportRecord,topics} from "../docs/guide.mjs";
test("complete synthetic report",()=>{let r={};for(const s of steps)r=choose(r,s.key,s.options[0]);const e=exportRecord(r);assert.equal(e.synthetic,true);assert.equal(e.official_report,false);assert.equal(e.submitted,false);assert.equal(Object.keys(e.fields).length,4)});
test("reject out-of-order answers",()=>assert.throws(()=>choose({},steps[1].key,steps[1].options[0])));
test("reject invented medicine",()=>assert.throws(()=>choose({},"medicine","real patient name")));
test("reject incomplete export",()=>assert.throws(()=>exportRecord({})));
test("official reporting guidance is not a submission",()=>assert.match(topics["How to report?"],/does not submit/));
test("emergency guidance directs immediate care",()=>assert.match(topics["Emergency guidance"],/immediately/));
