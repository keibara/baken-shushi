"use strict";
const FALLBACK_SCHEDULE={"2026-12-05":["中山","中京","阪神"],"2026-12-06":["中山","中京","阪神"],"2026-12-12":["中山","中京","阪神"],"2026-12-13":["中山","中京","阪神"],"2026-12-19":["中山","中京","阪神"],"2026-12-20":["中山","中京","阪神"],"2026-12-26":["中山","阪神"],"2026-12-27":["中山","阪神"],"2027-01-04":["中山","京都"],"2027-01-05":["中山","京都"],"2027-01-09":["中山","京都"],"2027-01-10":["中山","京都"],"2027-01-11":["中山","京都"],"2027-01-16":["中山","京都"],"2027-01-17":["中山","京都"],"2027-01-23":["中山","京都","小倉"],"2027-01-24":["中山","京都","小倉"],"2027-01-30":["東京","京都","小倉"],"2027-01-31":["東京","京都","小倉"],"2027-02-06":["東京","京都","小倉"],"2027-02-07":["東京","京都","小倉"],"2027-02-13":["東京","京都","小倉"],"2027-02-14":["東京","京都","小倉"],"2027-02-20":["東京","阪神","小倉"],"2027-02-21":["東京","阪神","小倉"],"2027-02-27":["中山","阪神","小倉"],"2027-02-28":["中山","阪神","小倉"],"2027-03-06":["中山","阪神"],"2027-03-07":["中山","阪神"],"2027-03-08":["中山","阪神"],"2027-03-13":["中山","中京","阪神"],"2027-03-14":["中山","中京","阪神"],"2027-03-20":["中京","阪神"],"2027-03-21":["中山","阪神"],"2027-03-22":["中山","中京"],"2027-03-27":["中山","中京","阪神"],"2027-03-28":["中山","中京","阪神"],"2027-04-03":["中山","阪神"],"2027-04-04":["中山","阪神"],"2027-04-10":["福島","中山","阪神"],"2027-04-11":["福島","中山","阪神"],"2027-04-17":["福島","中山","阪神"],"2027-04-18":["福島","中山","阪神"],"2027-04-24":["福島","東京","阪神"],"2027-04-25":["福島","東京","阪神"],"2027-05-01":["新潟","東京","京都"],"2027-05-02":["新潟","東京","京都"],"2027-05-08":["新潟","東京","京都"],"2027-05-09":["新潟","東京","京都"],"2027-05-15":["新潟","東京","京都"],"2027-05-16":["新潟","東京","京都"],"2027-05-22":["新潟","東京","京都"],"2027-05-23":["新潟","東京","京都"],"2027-05-29":["東京","京都"],"2027-05-30":["東京","京都"],"2027-06-05":["函館","東京","阪神"],"2027-06-06":["函館","東京","阪神"],"2027-06-12":["函館","東京","阪神"],"2027-06-13":["函館","東京","阪神"],"2027-06-19":["函館","東京","阪神"],"2027-06-20":["函館","東京","阪神"],"2027-06-26":["函館","福島","小倉"],"2027-06-27":["函館","福島","小倉"],"2027-07-03":["札幌","福島","小倉"],"2027-07-04":["札幌","福島","小倉"],"2027-07-10":["札幌","福島","小倉"],"2027-07-11":["札幌","福島","小倉"],"2027-07-17":["札幌","福島","小倉"],"2027-07-18":["札幌","福島","小倉"],"2027-07-24":["函館","新潟","中京"],"2027-07-25":["函館","新潟","中京"],"2027-07-31":["函館","新潟","中京"],"2027-08-01":["函館","新潟","中京"],"2027-08-07":["函館","新潟","中京"],"2027-08-08":["函館","新潟","中京"],"2027-08-14":["札幌","新潟","中京"],"2027-08-15":["札幌","新潟","中京"],"2027-08-21":["札幌","新潟","中京"],"2027-08-22":["札幌","新潟","中京"],"2027-08-28":["札幌","新潟","中京"],"2027-08-29":["札幌","新潟","中京"],"2027-09-04":["札幌","中山","阪神"],"2027-09-05":["札幌","中山","阪神"],"2027-09-11":["中山","阪神"],"2027-09-12":["中山","阪神"],"2027-09-18":["中山","阪神"],"2027-09-19":["中山","阪神"],"2027-09-20":["中山","阪神"],"2027-09-25":["中山","阪神"],"2027-09-26":["中山","阪神"],"2027-10-02":["東京","京都"],"2027-10-03":["東京","京都"],"2027-10-09":["東京","京都"],"2027-10-10":["東京","京都"],"2027-10-11":["東京","京都"],"2027-10-16":["新潟","東京","京都"],"2027-10-17":["新潟","東京","京都"],"2027-10-23":["新潟","東京","京都"],"2027-10-24":["新潟","東京","京都"],"2027-10-30":["東京","京都"],"2027-10-31":["東京","京都"],"2027-11-01":["東京","京都"],"2027-11-06":["福島","東京","京都"],"2027-11-07":["福島","東京","京都"],"2027-11-13":["福島","東京","京都"],"2027-11-14":["福島","東京","京都"],"2027-11-20":["福島","東京","京都"],"2027-11-21":["福島","東京","京都"],"2027-11-27":["東京","京都"],"2027-11-28":["東京","京都"],"2027-11-29":["東京","京都"],"2027-12-04":["中山","中京","阪神"],"2027-12-05":["中山","中京","阪神"],"2027-12-11":["中山","中京","阪神"],"2027-12-12":["中山","中京","阪神"],"2027-12-18":["中山","中京","阪神"],"2027-12-19":["中山","中京","阪神"],"2027-12-25":["中山","阪神"],"2027-12-26":["中山","阪神"],"2027-12-28":["中山","阪神"]};
let SCHEDULE={...FALLBACK_SCHEDULE};
let MEETING_DAYS={"2026-12-26":{"中山":7,"阪神":7},"2026-12-27":{"中山":8,"阪神":8}}; // schedule.jsonのdaysで上書き（回次内の何日目）
const VENUES=["札幌","函館","福島","新潟","中山","東京","中京","京都","阪神","小倉"];
const BET_TYPES=["単勝","複勝","枠連","馬連","ワイド","馬単","3連複","3連単"];
const ALL_BET_TYPES=[...BET_TYPES,"WIN5"];
const KEY="baken-shushi-v1";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yen=n=>(n<0?"-¥":"¥")+Math.abs(Math.round(n)).toLocaleString("ja-JP");
const signed=n=>(n>0?"+":"")+yen(n);
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const parseDate=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const fmtDate=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const addDays=(s,n)=>{const d=parseDate(s);d.setDate(d.getDate()+n);return fmtDate(d)};
const jpDate=s=>{const d=parseDate(s);return d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日（"+"日月火水木金土"[d.getDay()]+"）"};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

const PERIODS=["日別","週別","月別","年別","総合"];
function defaultSettings(){return {defaultPeriod:"日別",defaultTab:0,raceLayout:"縦型",layoutV2:true,minusOnInput:false}}
function normalizeSettings(x){
  const d=defaultSettings(),o=(x&&typeof x==="object")?x:{};
  return {
    defaultPeriod:PERIODS.includes(o.defaultPeriod)?o.defaultPeriod:d.defaultPeriod,
    defaultTab:Number.isInteger(o.defaultTab)&&o.defaultTab>=0&&o.defaultTab<=4?o.defaultTab:d.defaultTab,
    /* 縦型標準化への一度だけの移行: layoutV2未設定の旧データは全員縦型へ。以後は設定を尊重 */
    raceLayout:o.layoutV2===true?(o.raceLayout==="横型"?"横型":"縦型"):"縦型",
    layoutV2:true,
    minusOnInput:o.minusOnInput===true};
}
function freshState(){return {people:["1人目","2人目","3人目"],bets:[],korogashi:[],venueOverrides:{},lastBetType:"ワイド",settings:defaultSettings()}}
let state=load();
function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));
    if(s&&Array.isArray(s.bets)){
      const people=Array.isArray(s.people)?s.people.slice(0,3):[];
      while(people.length<3)people.push((people.length+1)+"人目");
      return {people,bets:s.bets,korogashi:Array.isArray(s.korogashi)?s.korogashi:[],
        venueOverrides:(s.venueOverrides&&typeof s.venueOverrides==="object")?s.venueOverrides:{},
        lastBetType:s.lastBetType||"ワイド",settings:normalizeSettings(s.settings)};
    }}catch(e){}
  return freshState();
}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}

let tab=state.settings.defaultTab; // 0-2 person, 3 all, 4 korogashi（設定のデフォルトタブ）
let selDate=todayStr(); // デフォルト表示日は当日（開催がない日も当日）
let summaryOpen=false;
let panel=null;let pendCalc=null; // {id,value} 結果待ちの払戻電卓 // {venue,race,person,betType,stake,payout,field,expr,editId}
let venueEdit=false;
let calMonth=null; // カレンダー表示月 "YYYY-MM"（null=選択日に追従）
let errMsg="";
let settingsOpen=false;

function venuesFor(date){
  if(state.venueOverrides[date])return state.venueOverrides[date];
  return SCHEDULE[date]||[];
}
function visibleBets(){return tab===3?state.bets:state.bets.filter(b=>b.person===tab)}
function stats(bets){
  const done=bets.filter(b=>b.payout!==null&&b.payout!==undefined);
  const pendStake=state.settings.minusOnInput?bets.filter(b=>b.payout===null||b.payout===undefined).reduce((a,b)=>a+b.stake,0):0;
  const stake=done.reduce((a,b)=>a+b.stake,0)+pendStake,pay=done.reduce((a,b)=>a+b.payout,0);
  const hits=done.filter(b=>b.payout>0).length;
  return {stake,pay,profit:pay-stake,count:done.length,hits,
    rate:stake?pay/stake*100:null,hitRate:done.length?hits/done.length*100:null};
}
function periodStats(){
  const bets=visibleBets(),d=parseDate(selDate);
  const monday=addDays(selDate,-((d.getDay()+6)%7));
  const ranges={
    "日別":[selDate,selDate],"週別":[monday,addDays(monday,6)],
    "月別":[selDate.slice(0,8)+"01",fmtDate(new Date(d.getFullYear(),d.getMonth()+1,0))],
    "年別":[selDate.slice(0,4)+"-01-01",selDate.slice(0,4)+"-12-31"],
    "総合":[null,null]};
  return Object.entries(ranges).map(([label,[a,b]])=>[label,stats(bets.filter(x=>(!a||x.date>=a)&&(!b||x.date<=b)))]);
}
function cls(n){return n>0?"pos":n<0?"neg":""}
const manYen=n=>Math.abs(n)<10000?signed(n):(n>0?"+":"-")+(Math.abs(n)/10000).toFixed(1)+"万";
/* カレンダー金額: 円マークなし、5桁まではそのまま、6桁は万（小数1桁）、7桁以上は万（整数） */
const calYen=n=>{const a=Math.abs(Math.round(n)),s=n>0?"+":n<0?"-":"";
  if(a<100000)return s+a.toLocaleString("ja-JP");
  if(a<1000000){const m=(a/10000).toFixed(1);return s+(+m>=100?Math.round(a/10000):m)+"万";}
  return s+Math.round(a/10000).toLocaleString("ja-JP")+"万";};
/* 開催何日目: schedule.jsonで同一場の開催日を遡り、7日超空いたら別開催とみなして数える（回次はデータに無いため日目のみ） */
function meetingDay(venue,date){
  if(MEETING_DAYS[date]&&MEETING_DAYS[date][venue])return MEETING_DAYS[date][venue];
  const dates=Object.keys(SCHEDULE).filter(d=>SCHEDULE[d].includes(venue)).sort();
  const i=dates.indexOf(date);
  if(i<0)return null;
  let n=1;
  for(let j=i;j>0;j--){
    const gap=(parseDate(dates[j])-parseDate(dates[j-1]))/86400000;
    if(gap>7)break;
    n++;
  }
  return n;
}

function summaryLabel(period){
  const d=parseDate(selDate);
  if(period==="週別"){const mon=addDays(selDate,-((d.getDay()+6)%7));return mon.slice(5).replace("-","/")+"〜"+addDays(mon,6).slice(5).replace("-","/")+" の収支（週別）"}
  if(period==="月別")return d.getFullYear()+"年"+(d.getMonth()+1)+"月 の収支（月別）";
  if(period==="年別")return d.getFullYear()+"年 の収支（年別）";
  if(period==="総合")return "総合収支";
  return jpDate(selDate)+"の収支";
}
function render(){
  const app=$("#app");
  const tabs=[...state.people,"全員","複勝コロ"];
  let h=`<div class="tabs">${tabs.map((t,i)=>`<button class="pill ${!settingsOpen&&tab===i?"on":""}" data-tab="${i}">${esc(t)}</button>`).join("")}<button class="pill ${settingsOpen?"on":""}" data-act="settings">設定</button></div>`;
  if(settingsOpen){app.innerHTML=h+renderSettings();bind();return}
  if(tab===4){app.innerHTML=h+renderKorogashi();bind();return}
  const periods=periodStats();
  const day=(periods.find(([l])=>l===state.settings.defaultPeriod)||periods[0])[1];
  const pend=visibleBets().filter(b=>b.payout===null||b.payout===undefined);
  h+=`<button class="summary" data-act="summary">
    <div class="lab">${summaryLabel(state.settings.defaultPeriod)}${pend.length?`（結果待ち ${pend.length}件 ${yen(pend.reduce((a,b)=>a+b.stake,0))}）`:""}</div>
    <div class="big num ${cls(day.profit)}">${signed(day.profit)}</div>
    <div class="sub num">回収率 ${day.rate===null?"—":day.rate.toFixed(1)+"%"} ／ 購入 ${yen(day.stake)} ／ 払戻 ${yen(day.pay)} ／ 的中率 ${day.hitRate===null?"—":day.hitRate.toFixed(0)+"%"}</div>`;
  if(summaryOpen){
    h+=`<div class="periods">${periods.map(([l,s])=>`<div><span>${l}</span><span class="num ${cls(s.profit)}">${signed(s.profit)}（${s.rate===null?"—":s.rate.toFixed(1)+"%"}）</span></div>`).join("")}</div>`;
  }
  h+=`</button>`;
  h+=`<div class="datebar"><button data-act="prev">‹</button><label class="datefield"><span>${jpDate(selDate)}</span><input type="date" id="dateInput" value="${selDate}" aria-label="日付"></label><button data-act="next">›</button><button data-act="today">今日</button></div>`;
  // venues & races
  const venues=venuesFor(selDate);
  h+=`<h2>開催場所とレース <button class="venueeditbtn" data-act="venueEdit">開催場を変更</button></h2>`;
  if(venueEdit){
    h+=`<div class="venueedit">${VENUES.map(v=>`<button class="chip ${venues.includes(v)?"on":""}" data-venue-toggle="${v}">${v}</button>`).join("")}
    <button class="chip" data-act="venueAuto">自動判定に戻す</button></div>`;
  }
  if(!venues.length)h+=`<div class="card">開催なし</div>`;
  const raceBtn=(v,r,compact)=>{
    const bs=visibleBets().filter(b=>b.date===selDate&&b.venue===v&&b.race===r);
    const s=stats(bs),p=bs.filter(b=>b.payout==null).length;
    const label=bs.length?(p&&!s.count?"結果待ち":signed(s.profit)):"未入力";
    const stakeTotal=bs.reduce((a,b)=>a+b.stake,0);
    const sel=panel&&panel.venue===v&&panel.race===r;
    const stateCls=(bs.length?"filled":"uninput")+(p?" pendbox":"");
    if(compact){
      const main=bs.length&&s.count?`<span class="num profit ${cls(s.profit)}">${label}</span>`:p?`<span class="pendlabel">${label}</span>`:`<span class="muted">${label}</span>`;
      return `<button class="race compact ${stateCls} ${sel?"sel":""}" data-race="${v}|${r}" aria-label="${v} ${r}R">${main}${bs.length?`<small class="num stake">購入 ${yen(stakeTotal)}</small>`:""}</button>`;
    }
    return `<button class="race ${stateCls} ${sel?"sel":""}" data-race="${v}|${r}">${r}R<small class="num ${bs.length&&s.count?cls(s.profit):p?"pendlabel":""}">${label}</small>${bs.length?`<small class="num stake">購入 ${yen(stakeTotal)}</small>`:""}</button>`;
  };
  if(state.settings.raceLayout==="縦型"&&venues.length){
    /* 縦型: 左にレース番号列、場ごとの列に低いボックス（開催数で列幅が変わる） */
    h+=`<div class="venuegrid" style="grid-template-columns:34px repeat(${venues.length},minmax(0,1fr))">`;
    h+=`<div></div>`+venues.map(v=>{const md=meetingDay(v,selDate);
      return `<div class="venuehead">${v}${md?`<span class="meetday">${md}日目</span>`:""}</div>`}).join("");
    for(let r=1;r<=12;r++){
      h+=`<div class="raceno">${r}R</div>`;
      for(const v of venues)h+=raceBtn(v,r,true);
      /* B案: 電卓は押したレースの行のすぐ下に開く */
      if(panel&&!panel.win5&&panel.race===r&&venues.includes(panel.venue))
        h+=`<div class="panelrow" style="grid-column:1/-1">${renderPanel()}</div>`;
    }
    h+=`</div>`;
  }else{
    for(const v of venues){
      const md=meetingDay(v,selDate);h+=`<div class="venue"><span>${v}${md?`<span class="meetday">${md}日目</span>`:""}</span></div><div class="grid">`;
      for(let r=1;r<=12;r++){
        h+=raceBtn(v,r);
        /* B案: 横型でも押したレースの行（4つごと）のすぐ下に開く */
        if(r%4===0&&panel&&!panel.win5&&panel.venue===v&&panel.race>r-4&&panel.race<=r)
          h+=`<div class="panelrow" style="grid-column:1/-1">${renderPanel()}</div>`;
      }
      h+=`</div>`;
    }
  }
  if(venues.length){
    /* WIN5は独立ボックス（開催日は毎日。土曜も発売あり） */
    const wbs=visibleBets().filter(b=>b.date===selDate&&b.betType==="WIN5");
    const ws=stats(wbs),wp=wbs.filter(b=>b.payout==null).length;
    const wlabel=wbs.length?(wp&&!ws.count?"結果待ち":signed(ws.profit)):"未入力";
    h+=`<button class="win5box ${wp?"pendbox":""} ${panel&&panel.win5?"sel":""}" data-act="win5"><span><b>WIN5</b></span><span class="num ${wbs.length&&ws.count?cls(ws.profit):wp?"pendlabel":"win5muted"}">${wlabel}${wbs.length?`<small class="num">購入 ${yen(wbs.reduce((a,b)=>a+b.stake,0))}</small>`:""}</span></button>`;
    if(panel&&panel.win5)h+=renderPanel();
  }
  h+=`<div style="margin-top:10px"><button class="pill" data-act="amountOnly">レースを選ばず金額だけ記録</button></div>`;
  if(panel&&!panel.venue&&!panel.win5)h+=renderPanel();
  // pending
  const pendAll=visibleBets().filter(b=>b.payout==null).sort((a,b)=>a.date<b.date?-1:1);
  if(pendAll.length){
    h+=`<h2>結果待ち ${pendAll.length}件（購入 ${yen(pendAll.reduce((a,b)=>a+b.stake,0))}）<span class="headhint">タップで払戻入力・左スワイプで削除</span></h2><div class="card">`;
    for(const b of pendAll){
      const open=pendCalc&&pendCalc.id===b.id;
      h+=`<div class="swipe pendrow"><button class="swipe-del" data-del="${b.id}">削除</button><div class="swipe-main" data-pend-open="${b.id}"><div class="row"><span>${b.date.slice(5)} ${b.betType==="WIN5"?"WIN5":esc(b.venue||"")+" "+(b.race?b.race+"R":"")+" "+esc(b.betType)}<br><span class="mini num">購入 ${yen(b.stake)}${tab===3?" ／ "+esc(state.people[b.person]):""}</span></span>
      <span class="pendlabel">${open?"入力中":"結果待ち"}</span></div></div></div>`;
      if(open){
        h+=`<div class="calc"><button class="on" style="flex:1"><div class="lab">払戻金額・入力中</div><div class="amt num">${pendCalc.value===""?"未入力":yen(Number(evalExpr(pendCalc.value)??0))+(pendCalc.value.includes("*")||pendCalc.value.includes("+")?"（"+esc(pendCalc.value)+"）":"")}</div></button></div>`;
        h+=`<div class="keys">${[1,2,3,4,5,6,7,8,9,"00",0,"⌫"].map(k=>`<button data-pend-key="${k}">${k}</button>`).join("")}</div>`;
        h+=`<div class="ops ops4"><button data-pend-op="*">×</button><button data-pend-op="+">＋</button><button data-pend-clear="1">クリア</button><button data-pend-close="1" style="background:#eceff3;color:#1a1d21">閉じる</button></div>`;
        h+=`<div class="actions"><button class="miss" data-pend-miss="${b.id}">外れで確定</button><button class="primary" data-pend-settle="${b.id}">＝確定</button></div>`;
      }
    }
    h+=`</div>`;
  }
  h+=renderCalendar();
  h+=renderBetTypes();
  h+=renderHistory();
  h+=renderCharts();
  app.innerHTML=h;bind();
}
function renderSettings(){
  const st=state.settings;
  const tabNames=[...state.people,"全員","複勝コロ"];
  let h=`<h2>設定</h2><div class="card settings">`;
  h+=`<div class="setlabel">収支のデフォルト表示</div><div class="chips">${PERIODS.map(x=>`<button class="chip ${st.defaultPeriod===x?"on":""}" data-set-period="${x}">${x}</button>`).join("")}</div>`;
  h+=`<div class="setlabel">開いた時のタブ</div><div class="chips">${tabNames.map((t,i)=>`<button class="chip ${st.defaultTab===i?"on":""}" data-set-tab="${i}">${esc(t)}</button>`).join("")}</div>`;
  h+=`<div class="setlabel">開催場所とレースの表示</div><div class="chips">${["横型","縦型"].map(x=>`<button class="chip ${st.raceLayout===x?"on":""}" data-set-layout="${x}">${x}</button>`).join("")}</div>`;
  h+=`<div class="setlabel">入力した時点でマイナスにする</div><div class="chips"><button class="chip ${st.minusOnInput?"on":""}" data-set-minus="1">オン</button><button class="chip ${!st.minusOnInput?"on":""}" data-set-minus="0">オフ</button></div>`;
  h+=`<div class="setlabel">データ</div><div class="setbtns">
    <button data-act="rename">名前を変更</button>
    <button data-act="export">JSON書き出し</button>
    <button data-act="import">JSON読み込み</button>
    <button data-act="deleteAll" style="color:#dc2626">全データ削除</button></div>`;
  h+=`</div><div style="margin-top:12px"><button class="pill on" data-act="settingsClose">戻る</button></div>`;
  return h;
}
function renderPanel(){
  const p=panel;
  const existing=p.win5?state.bets.filter(b=>b.date===selDate&&b.betType==="WIN5"&&(tab===3||b.person===tab)):p.venue?state.bets.filter(b=>b.date===selDate&&b.venue===p.venue&&b.race===p.race&&(tab===3||b.person===tab)):[];
  let h=`<div class="card"><div style="display:flex;justify-content:space-between"><b>${p.win5?"WIN5":p.venue?esc(p.venue)+" "+p.race+"R":"金額だけ記録"}</b><button class="pill" data-act="closePanel">閉じる</button></div>`;
  for(const b of existing){
    const profit=b.payout==null?null:b.payout-b.stake;
    h+=`<div class="swipe recrow ${profit===null?"pendrow":""}"><button class="swipe-del" data-del="${b.id}">削除</button><div class="swipe-main" data-edit="${b.id}"><div class="row"><span>${esc(b.betType)} <span class="mini num">購入 ${yen(b.stake)} → 払戻 ${b.payout==null?"結果待ち":yen(b.payout)}${tab===3?" ／ "+esc(state.people[b.person]):""}</span></span>
    <span class="num ${profit===null?"pendlabel":cls(profit)}">${profit===null?"結果待ち":signed(profit)}</span></div></div></div>`;
  }
  h+=`<div class="chips">${state.people.map((n,i)=>`<button class="chip ${p.person===i?"on":""}" data-person="${i}">${esc(n)}</button>`).join("")}</div>`;
  if(!p.win5)h+=`<div class="bettypes">${BET_TYPES.map(t=>`<button class="chip ${p.betType===t?"on":""}" data-bettype="${t}">${t}</button>`).join("")}</div>`;
  const amt=v=>v===""||v===null?"未入力":yen(Number(v));
  h+=`<div class="calc">
    <button class="${p.field==="stake"?"on":""}" data-field="stake"><div class="lab">購入金額${p.field==="stake"?"・入力中":""}</div><div class="amt num">${amt(p.stake)}</div></button>
    <button class="${p.field==="payout"?"on":""}" data-field="payout"><div class="lab">払戻金額${p.field==="payout"?"・入力中":""}</div><div class="amt num">${amt(p.payout)}</div></button></div>`;
  h+=`<div class="quick">${[500,1500,2000].map(n=>`<button data-quick="${n}">${n.toLocaleString()}</button>`).join("")}<button data-act="clear">クリア</button></div>`;
  h+=`<div class="keys">${[1,2,3,4,5,6,7,8,9,"00",0,"⌫"].map(k=>`<button data-key="${k}">${k}</button>`).join("")}</div>`;
  h+=`<div class="ops"><button data-op="*">×</button><button data-op="+">＋</button><button data-act="nextField">＝</button></div>`;
  h+=`<div class="err">${esc(errMsg)}</div>`;
  h+=`<div class="actions"><button class="miss" data-act="miss">外れで確定</button><button class="pendingbtn" data-act="pending">結果待ちへ</button><button class="primary" data-act="record">記録する</button></div>`;
  h+=`</div>`;
  return h;
}
function renderCalendar(){
  const base=calMonth?parseDate(calMonth+"-01"):parseDate(selDate);
  const y=base.getFullYear(),m=base.getMonth();
  const first=new Date(y,m,1),startOffset=first.getDay(),days=new Date(y,m+1,0).getDate();
  let h=`<div class="calhead"><h2>カレンダー</h2><span class="calnav"><button data-calnav="-1" aria-label="前月">◀</button><span class="calmonth">${y}年${m+1}月</span><button data-calnav="1" aria-label="翌月">▶</button></span></div>`;
  h+=`<div class="cal">${["日","月","火","水","木","金","土"].map((x,i)=>`<div class="dow ${i===0?"sun":i===6?"sat":""}">${x}</div>`).join("")}`;
  for(let i=0;i<startOffset;i++)h+=`<div></div>`;
  for(let day=1;day<=days;day++){
    const ds=fmtDate(new Date(y,m,day));
    const bets=visibleBets().filter(b=>b.date===ds);
    const s=stats(bets);
    const dayVenues=venuesFor(ds);
    const badges=bets.length?"":dayVenues.map(v=>{const md=meetingDay(v,ds);return `<span class="vbadge vb${VENUES.indexOf(v)}">${v}${md??""}</span>`}).join("");
    const amtText=s.count?calYen(s.profit):"";
    const amtCls=amtText.length>=8?"amt amt-tiny":amtText.length>=7?"amt amt-small":"amt";
    const rateText=s.rate===null?"":Math.round(s.rate)+"%";
    const sub=bets.length&&!s.count?`<small class="pendlabel">結果待ち</small>`
      :s.count?`<small class="num ${amtCls} ${cls(s.profit)}">${amtText}</small>${rateText?`<small class="num rate${rateText.length>=6?" rate-small":""}">${rateText}</small>`:""}`
      :dayVenues.length?`<small class="uninput">未入力</small>`:"";
    h+=`<button data-cal="${ds}" class="${ds===todayStr()?"today":""} ${ds===selDate?"sel":""}"><span class="dnum">${day}</span>${badges}${sub}</button>`;
  }
  return h+`</div>`;
}
function renderBetTypes(){
  const bets=visibleBets();
  let h=`<details class="box"><summary>券種別記録</summary>`;
  for(const t of ALL_BET_TYPES){
    const s=stats(bets.filter(b=>b.betType===t));
    if(!s.count&&!s.stake)continue;
    h+=`<div class="row"><span>${t}</span><span class="num">購入 ${yen(s.stake)} ／ 回収率 ${s.rate===null?"—":s.rate.toFixed(1)+"%"} ／ <span class="${cls(s.profit)}">${signed(s.profit)}</span></span></div>`;
  }
  return h+`</details>`;
}
function renderHistory(){
  const bets=[...visibleBets()].sort((a,b)=>a.date<b.date?1:-1);
  let h=`<details class="box"><summary>全履歴 ${bets.length}件</summary>`;
  let last="";
  for(const b of bets){
    if(b.date!==last){last=b.date;h+=`<div class="mini" style="margin-top:8px">${b.date}</div>`}
    const profit=b.payout==null?null:b.payout-b.stake;
    h+=`<div class="swipe recrow ${profit===null?"pendrow":""}"><button class="swipe-del" data-del="${b.id}">削除</button><div class="swipe-main" data-edit="${b.id}"><div class="row"><span>${b.betType==="WIN5"?"WIN5":esc(b.venue||"")+" "+(b.race?b.race+"R":"")+" "+esc(b.betType)}<br><span class="mini num">購入 ${yen(b.stake)} → 払戻 ${b.payout==null?"結果待ち":yen(b.payout)}${tab===3?" ／ "+esc(state.people[b.person]):""}</span></span>
    <span class="num ${profit===null?"pendlabel":cls(profit)}">${profit===null?"結果待ち":signed(profit)}</span></div></div></div>`;
  }
  return h+`</details>`;
}
/* グラフ: 確定分のみ。データがある月・年だけを出し、溜まるごとに増える */
function chartBar(title,entries,labelFn){
  const W=Math.max(340,entries.length*46),H=176,top=24,bottom=34,mid=(top+H-bottom)/2,half=(H-bottom-top)/2;
  const max=Math.max(1,...entries.map(([,v])=>Math.abs(v)));
  const slot=W/entries.length,bw=Math.min(34,slot*0.62);
  let s=`<div class="chart"><div class="charttitle">${title}</div><div class="chartscroll"><svg viewBox="0 0 ${W} ${H}" style="width:${W}px" role="img" aria-label="${title}">`;
  s+=`<line x1="0" y1="${mid}" x2="${W}" y2="${mid}" class="chartzero"/>`;
  entries.forEach(([k,v],i)=>{
    const bh=Math.max(v===0?0:2,Math.abs(v)/max*half);
    const x=i*slot+(slot-bw)/2,y=v>=0?mid-bh:mid;
    const vy=v>=0?y-5:y+bh+14;
    s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="3" class="${v>=0?"barpos":"barneg"}"><title>${esc(labelFn(k))} ${signed(v)}</title></rect>`;
    s+=`<text x="${(i*slot+slot/2).toFixed(1)}" y="${vy.toFixed(1)}" class="chartval ${v>=0?"tpos":"tneg"}">${manYen(v)}</text>`;
    s+=`<text x="${(i*slot+slot/2).toFixed(1)}" y="${H-18}" class="chartlab">${esc(labelFn(k))}</text>`;
  });
  return s+`</svg></div></div>`;
}
function chartLine(daily){
  const W=340,H=190,left=8,right=8,top=24,bottom=34;
  let cum=0;const pts=daily.map(([d,v])=>[d,cum+=v]);
  const vals=[0,...pts.map(p=>p[1])];
  let lo=Math.min(...vals),hi=Math.max(...vals);
  if(lo===hi){lo-=1000;hi+=1000}
  const pad=(hi-lo)*0.12;lo-=pad;hi+=pad;
  const X=i=>pts.length===1?W/2:left+i*(W-left-right)/(pts.length-1);
  const Y=v=>top+(hi-v)/(hi-lo)*(H-top-bottom);
  let s=`<div class="chart"><div class="charttitle">累積収支（総合） <span class="num ${cls(cum)}">${signed(cum)}</span></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="累積収支">`;
  s+=`<line x1="${left}" y1="${Y(0).toFixed(1)}" x2="${W-right}" y2="${Y(0).toFixed(1)}" class="chartzero"/>`;
  s+=`<text x="${left}" y="14" class="chartlab chartlab-l">${manYen(hi-pad)}</text>`;
  s+=`<text x="${left}" y="${(H-bottom+2).toFixed(1)}" class="chartlab chartlab-l">${manYen(lo+pad)}</text>`;
  for(let i=1;i<pts.length;i++){
    s+=`<line x1="${X(i-1).toFixed(1)}" y1="${Y(pts[i-1][1]).toFixed(1)}" x2="${X(i).toFixed(1)}" y2="${Y(pts[i][1]).toFixed(1)}" class="chartline ${pts[i][1]>=0?"lpos":"lneg"}"/>`;
  }
  pts.forEach(([d,v],i)=>{
    s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3" class="${v>=0?"barpos":"barneg"}"><title>${d} 累積 ${signed(v)}</title></circle>`;
  });
  const lab=d=>d.slice(0,4)===pts[pts.length-1][0].slice(0,4)?d.slice(5).replace("-","/"):d.slice(0,7).replace("-","/");
  const idx=[...new Set([0,Math.floor((pts.length-1)/2),pts.length-1])];
  for(const i of idx){
    const anchor=i===0?"start":i===pts.length-1?"end":"middle";
    s+=`<text x="${X(i).toFixed(1)}" y="${H-10}" text-anchor="${anchor}" class="chartlab">${lab(pts[i][0])}</text>`;
  }
  return s+`</svg></div>`;
}
function renderCharts(){
  const done=visibleBets().filter(b=>b.payout!==null&&b.payout!==undefined||state.settings.minusOnInput);
  let h=`<details class="box"><summary>グラフ</summary>`;
  if(!done.length)return h+`<div class="mini" style="margin-top:8px">確定した記録がまだないよ</div></details>`;
  const agg=len=>{
    const m=new Map();
    for(const b of done){const k=b.date.slice(0,len);m.set(k,(m.get(k)||0)+(b.payout||0)-b.stake)}
    return [...m.entries()].sort((a,b)=>a[0]<b[0]?-1:1);
  };
  h+=chartLine(agg(10));
  h+=chartBar("月別収支",agg(7),k=>k.slice(2).replace("-","/"));
  h+=chartBar("年別収支",agg(4),k=>k+"年");
  return h+`</details>`;
}
function renderKorogashi(){
  let h=`<h2>複勝コロ</h2>`;
  const active=state.korogashi.find(r=>!r.finished);
  if(!active){
    h+=`<div class="card"><div class="row"><span>開始額</span><span><input type="number" id="koroStart" value="1000" step="100"> <button class="pill on" data-act="koroStart">始める</button></span></div></div>`;
  }else{
    const step=active.steps[active.steps.length-1];
    h+=`<div class="card">
      <div class="row"><span>開始額</span><span class="num">${yen(active.start)}</span></div>
      <div class="row"><span>確保分</span><span class="num">${yen(active.reserved||0)}</span></div>
      <div class="row"><span>${active.steps.length}回目 購入金額</span><span class="num"><b>${yen(step.stake)}</b></span></div>
      <div class="row"><span>払戻</span><span><input type="number" id="koroPay" placeholder="払戻">
      <button class="pill on" data-act="koroSettle">確定</button>
      <button class="pill" data-act="koroMiss" style="color:#dc2626">外れ</button></span></div>
      <div class="row"><span></span><span><button class="pill" data-act="koroCashout">ここでやめる</button>
      <button class="pill" data-act="koroDelete" style="color:#dc2626">削除</button></span></div>
      ${active.steps.map((s,i)=>`<div class="row"><span class="mini">${i+1}回目</span><span class="num mini">購入 ${yen(s.stake)} → ${s.payout==null?"未確定":yen(s.payout)}</span></div>`).join("")}
    </div>`;
  }
  const done=state.korogashi.filter(r=>r.finished);
  if(done.length){
    h+=`<details class="box"><summary>ころがし履歴 ${done.length}件</summary>${done.map(r=>`<div class="row"><span class="mini">${r.date} 開始 ${yen(r.start)}・${r.steps.length}回</span><span class="num ${cls((r.finalAmount||0)-r.start)}">${yen(r.finalAmount||0)}</span></div>`).join("")}</details>`;
  }
  return h;
}
function evalExpr(expr){
  if(!/^[0-9+*]+$/.test(expr))return null;
  try{const v=Function('"use strict";return('+expr+")")();return Number.isFinite(v)?Math.round(v):null}catch(e){return null}
}
function commitPanel(mode){
  const p=panel;
  const stake=evalExpr(String(p.stake||""));
  if(!stake||stake<=0||stake%100!==0){errMsg="購入金額は100円単位で入れてね";render();return}
  let payout=null;
  if(mode==="miss")payout=0;
  else if(mode==="record"){
    if(p.payout===""||p.payout===null){errMsg="払戻を入れるか「結果待ちへ」だよ";render();return}
    payout=evalExpr(String(p.payout));if(payout===null||payout<0){errMsg="払戻を確認してね";render();return}
  }
  const rec={id:p.editId||uid(),person:p.person,date:selDate,venue:p.win5?"WIN5":p.venue||"",race:p.win5?null:p.race||null,betType:p.betType,stake,payout};
  if(p.editId){const i=state.bets.findIndex(b=>b.id===p.editId);if(i>=0)state.bets[i]={...state.bets[i],...rec}}
  else state.bets.push(rec);
  if(!p.win5)state.lastBetType=p.betType;errMsg="";save();
  panel={...p,stake:"",payout:"",field:"stake",editId:null};
  render();
}
function openPanel(venue,race){
  panel={venue,race,person:tab<3?tab:0,betType:BET_TYPES.includes(state.lastBetType)?state.lastBetType:"ワイド",stake:"",payout:"",field:"stake",editId:null};
  errMsg="";render();
}
function openWin5Panel(){
  panel={venue:"WIN5",race:null,win5:true,person:tab<3?tab:0,betType:"WIN5",stake:"",payout:"",field:"stake",editId:null};
  errMsg="";render();
}
function bind(){
  document.querySelectorAll("[data-tab]").forEach(el=>el.onclick=()=>{tab=+el.dataset.tab;settingsOpen=false;panel=null;render()});
  document.querySelectorAll("[data-set-period]").forEach(el=>el.onclick=()=>{state.settings.defaultPeriod=el.dataset.setPeriod;save();render()});
  document.querySelectorAll("[data-set-tab]").forEach(el=>el.onclick=()=>{state.settings.defaultTab=+el.dataset.setTab;save();render()});
  document.querySelectorAll("[data-set-minus]").forEach(el=>el.onclick=()=>{state.settings.minusOnInput=el.dataset.setMinus==="1";save();render()});
  document.querySelectorAll("[data-set-layout]").forEach(el=>el.onclick=()=>{state.settings.raceLayout=el.dataset.setLayout;save();render()});
  const di=$("#dateInput");if(di)di.onchange=()=>{selDate=di.value;panel=null;render()};
  document.querySelectorAll("[data-race]").forEach(el=>el.onclick=()=>{if(el.dataset.boxSwiped){delete el.dataset.boxSwiped;return}const[v,r]=el.dataset.race.split("|");openPanel(v,+r)});
  document.querySelectorAll("[data-cal]").forEach(el=>el.onclick=()=>{selDate=el.dataset.cal;calMonth=selDate.slice(0,7);panel=null;render();window.scrollTo(0,0)});
  document.querySelectorAll("[data-calnav]").forEach(el=>el.onclick=()=>{
    const base=calMonth?parseDate(calMonth+"-01"):parseDate(selDate);
    base.setMonth(base.getMonth()+Number(el.dataset.calnav));
    calMonth=fmtDate(base).slice(0,7);render();
  });
  document.querySelectorAll("[data-venue-toggle]").forEach(el=>el.onclick=()=>{
    const cur=[...venuesFor(selDate)],v=el.dataset.venueToggle;
    state.venueOverrides[selDate]=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v].sort((a,b)=>VENUES.indexOf(a)-VENUES.indexOf(b));
    save();render();
  });
  document.querySelectorAll("[data-person]").forEach(el=>el.onclick=()=>{panel.person=+el.dataset.person;render()});
  document.querySelectorAll("[data-bettype]").forEach(el=>el.onclick=()=>{panel.betType=el.dataset.bettype;state.lastBetType=panel.betType;save();render()});
  document.querySelectorAll("[data-field]").forEach(el=>el.onclick=()=>{panel.field=el.dataset.field;render()});
  document.querySelectorAll("[data-quick]").forEach(el=>el.onclick=()=>{panel[panel.field]=el.dataset.quick;render()});
  document.querySelectorAll("[data-key]").forEach(el=>el.onclick=()=>{
    const k=el.dataset.key;let v=String(panel[panel.field]||"");
    panel[panel.field]=k==="⌫"?v.slice(0,-1):v+k;render();
  });
  document.querySelectorAll("[data-op]").forEach(el=>el.onclick=()=>{panel[panel.field]=String(panel[panel.field]||"")+el.dataset.op;render()});
  const bindSwipe=(el,onTap)=>{
    let sx=0,sy=0,base=0,dx=0,horiz=false,swiped=false;
    const setX=x=>{el.style.transform=`translateX(${x}px)`};
    el.addEventListener("touchstart",e=>{
      const t=e.touches[0];sx=t.clientX;sy=t.clientY;dx=0;horiz=false;swiped=false;
      base=el.classList.contains("open")?-76:0;
      document.querySelectorAll(".swipe-main.open").forEach(o=>{if(o!==el){o.classList.remove("open");o.style.transform=""}});
      el.style.transition="none";
    },{passive:true});
    el.addEventListener("touchmove",e=>{
      const t=e.touches[0],mx=t.clientX-sx,my=t.clientY-sy;
      if(!horiz&&Math.abs(mx)>8&&Math.abs(mx)>Math.abs(my)*1.5)horiz=true;
      if(horiz){e.preventDefault();dx=Math.max(-76,Math.min(0,base+mx));setX(dx)}
    },{passive:false});
    const end=()=>{
      el.style.transition="";
      if(horiz&&Math.abs(dx-base)>8)swiped=true;
      const open=dx<-38;
      el.classList.toggle("open",open);
      setX(open?-76:0);
    };
    el.addEventListener("touchend",end);
    el.addEventListener("touchcancel",end);
    el.onclick=()=>{
      if(swiped){swiped=false;return}
      if(el.classList.contains("open")){el.classList.remove("open");setX(0);return}
      onTap();
    };
  };
  document.querySelectorAll("[data-edit]").forEach(el=>bindSwipe(el,()=>{
      const b=state.bets.find(x=>x.id===el.dataset.edit);if(!b)return;
      panel={venue:b.venue,race:b.race,win5:b.betType==="WIN5",person:b.person,betType:b.betType,stake:String(b.stake),payout:b.payout==null?"":String(b.payout),field:"stake",editId:b.id};
      selDate=b.date;errMsg="";render();
  }));
  document.querySelectorAll("[data-pend-open]").forEach(el=>bindSwipe(el,()=>{
      const id=el.dataset.pendOpen;pendCalc=pendCalc&&pendCalc.id===id?null:{id,value:""};render();
  }));
  /* レース／WIN5ボックスも左スワイプでその記録を削除（確認あり）、タップは編集パネル */
  const bindBoxSwipe=(el,getBets,label)=>{
    let sx=0,sy=0,swiped=false;
    el.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;swiped=false},{passive:true});
    el.addEventListener("touchmove",e=>{
      const t=e.touches[0],mx=t.clientX-sx,my=t.clientY-sy;
      if(mx<-48&&Math.abs(mx)>Math.abs(my)*1.5)swiped=true;
    },{passive:true});
    el.addEventListener("touchend",()=>{
      if(!swiped)return;
      el.dataset.boxSwiped="1";
      const bs=getBets();if(!bs.length)return;
      if(confirm(label+"の記録 "+bs.length+"件を削除する？")){
        const ids=new Set(bs.map(b=>b.id));
        state.bets=state.bets.filter(b=>!ids.has(b.id));
        panel=null;pendCalc=null;save();render();
      }
    },{passive:true});
    el.addEventListener("click",()=>{swiped=false},true);
  };
  document.querySelectorAll("[data-race]").forEach(el=>{
    const[v,r]=el.dataset.race.split("|");
    bindBoxSwipe(el,()=>visibleBets().filter(b=>b.date===selDate&&b.venue===v&&b.race===+r),v+" "+r+"R");
  });
  document.querySelectorAll(".win5box").forEach(el=>{
    bindBoxSwipe(el,()=>visibleBets().filter(b=>b.date===selDate&&b.betType==="WIN5"),"WIN5");
  });
  document.querySelectorAll("[data-del]").forEach(el=>el.onclick=()=>{if(confirm("削除する？")){state.bets=state.bets.filter(b=>b.id!==el.dataset.del);save();render()}});
  document.querySelectorAll("[data-pend-key]").forEach(el=>el.onclick=()=>{const k=el.dataset.pendKey;pendCalc.value=k==="⌫"?pendCalc.value.slice(0,-1):pendCalc.value+k;render()});
  document.querySelectorAll("[data-pend-op]").forEach(el=>el.onclick=()=>{pendCalc.value+=el.dataset.pendOp;render()});
  document.querySelectorAll("[data-pend-clear]").forEach(el=>el.onclick=()=>{pendCalc.value="";render()});
  document.querySelectorAll("[data-pend-close]").forEach(el=>el.onclick=()=>{pendCalc=null;render()});
  document.querySelectorAll("[data-pend-settle]").forEach(el=>el.onclick=()=>{
    const b=state.bets.find(x=>x.id===el.dataset.pendSettle);
    const v=evalExpr(pendCalc?pendCalc.value:"");if(!b||v===null||v<0)return;b.payout=v;pendCalc=null;save();render();
  });
  document.querySelectorAll("[data-pend-miss]").forEach(el=>el.onclick=()=>{const b=state.bets.find(x=>x.id===el.dataset.pendMiss);if(b){b.payout=0;pendCalc=null;save();render()}});
  document.querySelectorAll("[data-act]").forEach(el=>el.onclick=()=>{
    const a=el.dataset.act;
    if(a==="settings"){settingsOpen=!settingsOpen;panel=null;render()}
    else if(a==="settingsClose"){settingsOpen=false;render()}
    else if(a==="prev"){selDate=addDays(selDate,-1);panel=null;render()}
    else if(a==="next"){selDate=addDays(selDate,1);panel=null;render()}
    else if(a==="today"){selDate=todayStr();panel=null;render()}
    else if(a==="summary"){summaryOpen=!summaryOpen;render()}
    else if(a==="venueEdit"){venueEdit=!venueEdit;render()}
    else if(a==="venueAuto"){delete state.venueOverrides[selDate];save();venueEdit=false;render()}
    else if(a==="amountOnly")openPanel("",null);
    else if(a==="win5"){if(el.dataset.boxSwiped){delete el.dataset.boxSwiped}else openWin5Panel()}
    else if(a==="closePanel"){panel=null;errMsg="";render()}
    else if(a==="clear"){panel[panel.field]="";render()}
    else if(a==="nextField"){
      const v=evalExpr(String(panel[panel.field]||""));
      if(v!==null)panel[panel.field]=String(v);
      panel.field=panel.field==="stake"?"payout":"stake";render();
    }
    else if(a==="miss")commitPanel("miss");
    else if(a==="pending")commitPanel("pending");
    else if(a==="record")commitPanel("record");
    else if(a==="export")exportJSON();
    else if(a==="import")$("#importFile").click();
    else if(a==="rename"){
      for(let i=0;i<3;i++){const n=prompt((i+1)+"人目の名前",state.people[i]);if(n)state.people[i]=n}
      save();render();
    }
    else if(a==="deleteAll"){
      if(!confirm("全てのデータを削除する？\n記録・複勝コロ・名前・開催場の変更がすべて消えるよ。\nJSON書き出しは済んでる？"))return;
      if(!confirm("本当に削除する？この操作は戻せないよ。"))return;
      state=freshState();
      save();tab=0;settingsOpen=false;selDate=todayStr();panel=null;venueEdit=false;calMonth=null;errMsg="";render();
    }
    else if(a==="koroStart"){
      const v=Number($("#koroStart").value);if(!v||v%100)return;
      state.korogashi.push({id:uid(),date:todayStr(),start:v,reserved:0,finished:false,steps:[{stake:v,payout:null}]});
      save();render();
    }
    else if(a==="koroSettle"||a==="koroMiss"){
      const run=state.korogashi.find(r=>!r.finished);if(!run)return;
      const pay=a==="koroMiss"?0:Number($("#koroPay").value);
      if(a==="koroSettle"&&($("#koroPay").value===""||!(pay>=0)))return;
      const step=run.steps[run.steps.length-1];step.payout=pay;
      if(pay<100){run.finished=true;run.finalAmount=(run.reserved||0)+pay}
      else{const next=Math.floor(pay/100)*100;run.reserved=(run.reserved||0)+(pay-next);run.steps.push({stake:next,payout:null})}
      save();render();
    }
    else if(a==="koroCashout"){
      const run=state.korogashi.find(r=>!r.finished);if(!run)return;
      const step=run.steps[run.steps.length-1];
      run.finished=true;run.finalAmount=(run.reserved||0)+step.stake;save();render();
    }
    else if(a==="koroDelete"){
      if(confirm("削除する？")){state.korogashi=state.korogashi.filter(r=>r.finished);save();render()}
    }
  });
}
function exportJSON(){
  const blob=new Blob([JSON.stringify({app:"baken-shushi",version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="baken-shushi-"+todayStr()+".json";a.click();URL.revokeObjectURL(a.href);
}
$("#importFile").addEventListener("change",e=>{
  const f=e.target.files[0];if(!f)return;
  f.text().then(t=>{
    const data=JSON.parse(t),s=data.state||data;
    if(!s||!Array.isArray(s.bets)||!Array.isArray(s.people))throw new Error("形式が違うよ");
    if(!confirm("いまのデータを読み込んだ内容で置き換える？"))return;
    const people=s.people.slice(0,3);while(people.length<3)people.push((people.length+1)+"人目");
    state={people,bets:s.bets,korogashi:Array.isArray(s.korogashi)?s.korogashi:[],
      venueOverrides:(s.venueOverrides&&typeof s.venueOverrides==="object")?s.venueOverrides:{},
      lastBetType:s.lastBetType||"ワイド",
      settings:s.settings?normalizeSettings(s.settings):state.settings};
    save();panel=null;render();
  }).catch(()=>alert("読み込めなかったよ"));
  e.target.value="";
});
async function loadSchedule(){
  try{
    const res=await fetch("schedule.json",{cache:"no-store"});
    if(!res.ok)throw new Error(res.status);
    const data=await res.json();
    const sched=data.schedule||data;
    if(sched&&Object.keys(sched).length>=50){
      SCHEDULE={...FALLBACK_SCHEDULE,...sched};
      if(data.days)MEETING_DAYS=data.days;
      if(!SCHEDULE[selDate]&&selDate<todayStr()){}
      render();
    }
  }catch(e){/* 内蔵データで続行 */}
}
/* プルリフレッシュ: 引っ張ると最新データ（localStorage）・開催日程を再読み込みし、当日に戻す */
const pullEl=document.createElement("div");
pullEl.id="pullRefresh";
pullEl.textContent="引っ張って更新";
document.body.appendChild(pullEl);
let pullStartY=null,pullDist=0,pulling=false,refreshing=false;
const PULL_THRESHOLD=70;
function setPull(dist,label){
  /* 大枠（画面全体）は薄くしない。インジケータだけを出し入れする */
  pullEl.style.transform=`translate(-50%,${Math.min(dist,90)-44}px)`;
  pullEl.style.visibility=dist>8?"visible":"hidden";
  if(label)pullEl.textContent=label;
}
function refreshData(){
  if(refreshing)return;
  refreshing=true;
  setPull(56,"更新中…");
  /* キャッシュ回避で再読み込みし、最新版のHTML/CSS/JSを取得する */
  const u=new URL(location.href);
  u.searchParams.set("v",Date.now());
  location.replace(u.toString());
}
document.addEventListener("touchstart",e=>{
  if(refreshing||window.scrollY>0||e.touches.length!==1){pullStartY=null;return}
  pullStartY=e.touches[0].clientY;pullDist=0;pulling=false;
},{passive:true});
document.addEventListener("touchmove",e=>{
  if(pullStartY===null||refreshing)return;
  const dy=e.touches[0].clientY-pullStartY;
  if(dy<=0||window.scrollY>0){pullDist=0;setPull(0);return}
  pulling=true;
  pullDist=dy*0.55;
  if(e.cancelable)e.preventDefault();
  setPull(pullDist,pullDist>=PULL_THRESHOLD?"離して更新":"引っ張って更新");
},{passive:false});
document.addEventListener("touchend",()=>{
  if(pullStartY===null)return;
  const should=pulling&&pullDist>=PULL_THRESHOLD;
  pullStartY=null;pullDist=0;pulling=false;
  if(should)refreshData();else setPull(0,"引っ張って更新");
},{passive:true});
document.addEventListener("touchcancel",()=>{
  pullStartY=null;pullDist=0;pulling=false;if(!refreshing)setPull(0,"引っ張って更新");
},{passive:true});

render();
loadSchedule();
