export const topics = Object.freeze({
  "What is an ADR?": "An adverse drug reaction is a suspected harmful or unintended response associated with a medicine. A suspected report does not prove that a medicine caused the event.",
  "What is pharmacovigilance?": "Pharmacovigilance concerns detecting, assessing, understanding and preventing adverse effects and other medicine-related problems.",
  "How to report?": "In India, patients and healthcare professionals can use the official PvPI reporting route linked below. Record the suspected medicine, reaction, timing and available reporter information using official channels. This practice tool does not submit reports.",
  "What is a safety signal?": "A safety signal is information that suggests a possible new or changed safety concern that needs further evaluation. A signal is not proof of causality.",
  "Emergency guidance": "For severe symptoms such as trouble breathing, swelling of the face or throat, or collapse, seek emergency medical care immediately. Do not delay care to complete a report."
});
export const steps = Object.freeze([
  {key:"medicine",label:"Suspected medicine",prompt:"Select a fictional medicine in the training scenario.",options:["Example medicine A","Example medicine B","Unknown medicine"]},
  {key:"reaction",label:"Observed reaction",prompt:"What happened in this fictional case?",options:["Nausea","Skin rash","Headache"]},
  {key:"timing",label:"Time to onset",prompt:"When did the example reaction begin?",options:["Same day","Next day","Timing unknown"]},
  {key:"outcome",label:"Outcome",prompt:"What was the fictional outcome?",options:["Recovered","Ongoing","Unknown"]}
]);
export function choose(record,key,value){
  const next=steps.find(s=>!Object.hasOwn(record,s.key));
  if(!next||next.key!==key||!next.options.includes(value))throw new Error("Invalid practice response");
  return {...record,[key]:value};
}
export function exportRecord(record){
  if(steps.some(s=>!s.options.includes(record[s.key])))throw new Error("Incomplete practice report");
  return {schema_version:1,synthetic:true,official_report:false,submitted:false,fields:Object.fromEntries(steps.map(s=>[s.key,record[s.key]]))};
}
