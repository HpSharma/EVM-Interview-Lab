import { readFileSync, writeFileSync, renameSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const root = fileURLToPath(new URL('.', import.meta.url))
const file = p => resolve(root,p)
const read = p => readFileSync(file(p),'utf8')
const load = p => JSON.parse(read(p))
const days=load('course/days.json'), refs=load('course/sources.json')
const state=load('progress.json'), events=state.events
const tracks=['evm','design']
const [cmd='status',...args]=process.argv.slice(2)
const today=new Date().toLocaleDateString('sv-SE')
function check(cond,msg){if(!cond)throw new Error(msg)}
function date(s){
 const val=s??today
 check(/^\d{4}-\d\d-\d\d$/.test(val) && new Date(val+'T00:00:00Z').toISOString().slice(0,10)===val,'Use YYYY-MM-DD')
 return val
}
function plus(d,n){let t=new Date(d+'T00:00:00Z'); t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function last(n,t,kind){return events.findLast(e=>e.day===n&&e.track===t&&(!kind||kind===e.kind))}
const pass=(n,t)=>(last(n,t)?.score??-1)>=2
const parts=days.flatMap(d=>tracks.map(t=>[d.day,t]))
const missing=()=>parts.filter(([n,t])=>n<=14&&!pass(n,t)).map(([n,t])=>n+' '+t)
function reviews(at){
 return parts.flatMap(([n,t])=>{
  const e=events.findLast(x=>x.day===n&&x.track===t&&x.kind!=='pause')
  return e?.due && e.due<=at?[{day:n,track:t,due:e.due,revisit:e.next}]:[]
 }).sort((a,b)=>a.due.localeCompare(b.due))
}
function stats(at){
 const pause=events.filter(e=>e.kind==='pause'&&last(e.day,e.track)===e).reverse()
 const next=parts.find(([n,t])=>!last(n,t,'save'))
 const gaps=parts.filter(([n,t])=>last(n,t)?.score<2).map(([n,t])=>[n,t,last(n,t).next])
 return {asOf:at,planned:days.find(d=>d.date===at)?.day??null,passed:parts.filter(p=>pass(...p)).length,
 total:60,completedDays:days.filter(d=>tracks.every(t=>pass(d.day,t))).length,
 nextUnattempted:next??null,paused:pause,needsRepair:gaps,due:reviews(at),foundationsMissing:missing(),decision:state.decision??'Open. Ask at project start after foundations.'}
}
function render(){
 const data={days,refs,events,decision:state.decision,stats:stats(today)}
 const body=read('course/dashboard.template').replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
 writeFileSync(file('Study-Plan.html'),body)
}
function change(){
 const temp=file('progress.json.tmp')
 const current=JSON.stringify(state,null,2)+'\n'
 writeFileSync(temp,current,{flag:'wx'})
 renameSync(temp,file('progress.json'))
 render()
}
function run(){
 const say=v=>console.log(JSON.stringify(v,null,2))
 if(cmd==='status')return say(stats(date(args[0])))
 if(cmd==='refresh')return render()
 if(cmd==='choose'){
  check(!missing().length,'Finish or repair all 28 foundation blocks before choosing projects.')
  check(!state.decision,'Decision already saved. Discuss changes and edit progress.json deliberately.')
  check(args.length===5&&args.every(s=>s.trim().length>0),'Supply confirmed Lab A, Lab B, system, setup and demo scope.')
  const [labA,labB,system,setup,demo]=args
  state.decision={labA,labB,system,setup,demo,recorded:today}
  change();return say(state.decision)
 }
 const [d,track,...rest]=args, n=Number(d)
 check(['day','save','pause','review'].includes(cmd),'Commands: status, day, save, pause, review, choose, refresh. See README.md.')
 check(Number.isInteger(n)&&n>=1&&n<=30,'Day must be 1 to 30.')
 if(cmd==='day'){
  const row=days[n-1]
  return say({...row,sources:tracks.map(t=>refs[row[t].ref]),history:events.filter(e=>e.day===n),decision:state.decision})
 }
 check(tracks.includes(track),'Select evm or design.')
 if(n>=15 && n<=24 && cmd!=='pause')check(!!state.decision,'Project choices are open. Ask the learner before starting the build.')
 let entry={kind:cmd,day:n,track}
 if(cmd==='pause'){
  check(rest.length===1&&rest[0].trim(),'Supply the unanswered question or exact next action.')
  Object.assign(entry,{date:today,next:rest[0]})
 }else{
  const [raw,evidence,next,when]=rest,score=Number(raw),at=date(when)
  check(rest.length<=4&&/^[0-3]$/.test(raw)&&evidence?.trim()&&next?.trim(),'Use score 0–3, actual evidence and a retest prompt, plus an optional date.')
  const previous=events.findLast(e=>e.day===n&&e.track===track&&e.kind!=='pause')
  check(!previous||at>=previous.date,'Use a session date on or after the last attempt.')
  if(cmd==='review')check(pass(n,track)&&last(n,track)?.kind!=='pause','First complete or repair the full block using save. Resume a pause before review.')
  const step=cmd==='save'||score<2?0:Math.min(3,previous.step+1)
  Object.assign(entry,{date:at,score,evidence,next,step,due:step<3?plus(at,[1,3,7][step]):null})
 }
 events.push(entry);change();say(entry)
}
try{run()}catch(e){console.error(e.message);process.exitCode=1}
