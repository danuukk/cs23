import React,{useEffect,useRef,useState} from 'react';
import {PhotoViewer} from './PhotoViewer';
import {Download} from 'lucide-react';
import {mapById,type Tactic,economy} from './data';
type Group={label:string;position:string;players:number[];task:string};
const phaseT=[['Занять позиции','Два смока + флешка','Вход и размен','Бомба + постплэнт'],['Собраться вчетвером','Флешка по сигналу','Быстрый контакт','Поставить бомбу'],['Контактная тройка','Смок + флешка','Ближний размен','Поднять оружие'],['Собраться впятером','Сигнал на выход','Размен группой','Бомба / оружие'],['Занять проход','Дождаться инфы','Поздний выход','Смок под бомбу'],['Две пары','Молотов + флешка','Зачистить углы','Играть от бомбы']];
const phaseCT=[['Занять 2–1–2','Задержать гранатами','Ротация по инфе','Ретейк в паре'],['Держать пары','Размен контакта','Ротация по инфе','Ретейк вместе'],['Ближние позиции','Парный контакт','Ротация по инфе','Сохранить оружие'],['Расстановка 1–1–3','Совместный контакт','Сбор по инфе','Размен / сейв'],['Занять 2–1–2','Одна граната','Размен и ротация','Ретейк / сейв'],['Держать дистанцию','Смок / молотов','Подтвердить ротацию','Не идти по одному']];
function groups(t:Tactic):Group[]{
 const m=mapById(t.map);
 if(t.side==='CT'){
  if(t.economy==='Эко')return [{label:'Плэнт А',position:m.ctA,players:[1],task:'Информация'},{label:'Мид',position:m.ctMid,players:[4],task:'Следит за проходом'},{label:'Плэнт Б',position:m.ctB,players:[2,3,5],task:'Групповой контакт'}];
  return [{label:'Плэнт А',position:m.ctA,players:[1,2],task:'Контакт + размен'},{label:'Мид',position:m.ctMid,players:[3],task:'Информация'},{label:'Плэнт Б',position:m.ctB,players:[4,5],task:'Задержка + размен'}];
 }
 if(t.economy==='Эко')return [{label:'Общий проход',position:m.primary,players:[1,2,3,5],task:'Контакт, размен, бомба'},{label:'Хвост группы',position:m.primary,players:[4],task:'Прикрыть спину'},{label:'Плэнт '+(t.zone==='A'?'А':'Б'),position:m.clear,players:[],task:'Зачистить и поставить'}];
 if(t.economy==='Анти-эко')return [{label:'Первая пара',position:m.primary,players:[1,2],task:'Проверить углы'},{label:'Вторая пара',position:m.secondary,players:[3,5],task:'Гранаты + размен'},{label:'Фланг',position:m.flank,players:[4],task:'Следит за ротацией'}];
 if(t.economy==='Форс-бай')return [{label:'Контактная тройка',position:m.primary,players:[1,2,5],task:'Ближний контакт'},{label:'Поддержка',position:m.secondary,players:[3],task:'Смок / флешка'},{label:'Фланг',position:m.flank,players:[4],task:'Страховка'}];
 return [{label:'Контактная пара',position:m.primary,players:[1,2],task:'Первый + размен'},{label:'Поддержка и бомба',position:t.economy==='Пистолетный'?m.primary:m.secondary,players:[3,5],task:'Флешка, затем бомба'},{label:'Фланг',position:m.flank,players:[4],task:'Следит за ротацией'}];
}
function draw(canvas:HTMLCanvasElement,t:Tactic,compact:boolean){
 const m=mapById(t.map),g=groups(t),attack=t.side==='T',accent=attack?'#efba66':'#7ecbff',ci=economy.indexOf(t.economy),ph=(attack?phaseT:phaseCT)[ci];
 const W=compact?660:1024,H=compact?270:615;canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');if(!ctx)return;
 const rect=(x:number,y:number,w:number,h:number,fill:string,stroke?:string,r=12)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}};
 const txt=(v:string,x:number,y:number,size:number,color='#e7eaf0',weight=500,align:CanvasTextAlign='left')=>{ctx.font=weight+' '+size+'px system-ui, sans-serif';ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(v,x,y)};
 const wrap=(v:string,x:number,y:number,w:number,size:number,color:string,lines=2,weight=500,align:CanvasTextAlign='left')=>{ctx.font=weight+' '+size+'px system-ui,sans-serif';let a:string[]=[],line='';for(const word of v.split(' ')){const z=(line?line+' ':'')+word;if(ctx.measureText(z).width>w&&line){a.push(line);line=word}else line=z}if(line)a.push(line);a.slice(0,lines).forEach((l,i)=>txt(l,x,y+i*(size+5),size,color,weight,align))};
 const dot=(x:number,y:number,n:number,r:number)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=n===5&&attack?'#c4a0f4':accent;ctx.fill();txt(String(n),x,y,r*1.1,'#11161b',800,'center')};
 const arrow=(x:number,y:number,x2:number,y2:number,color:string,dash=false)=>{ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2.7;ctx.setLineDash(dash?[6,6]:[]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([]);let a=Math.atan2(y2-y,x2-x);ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-10*Math.cos(a-.52),y2-10*Math.sin(a-.52));ctx.lineTo(x2-10*Math.cos(a+.52),y2-10*Math.sin(a+.52));ctx.closePath();ctx.fill()};
 rect(0,0,W,H,'#12171d',undefined,0);
 ctx.strokeStyle='#202932';ctx.lineWidth=1;for(let i=0;i<W;i+=32){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,H);ctx.stroke()}for(let i=0;i<H;i+=32){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(W,i);ctx.stroke()}
 if(compact){
   txt(attack?'АТАКА · '+(t.zone==='A'?'А':'Б'):'ЗАЩИТА',20,24,17,accent,800);txt(t.economy,W-20,24,16,'#a4b0be',600,'right');
   const gap=9,bw=(W-40-2*gap)/3;
   g.forEach((v,i)=>{let x=20+i*(bw+gap);rect(x,49,bw,133,'#202832','#354351');txt(v.label,x+bw/2,67,13,'#c7d0de',700,'center');wrap(v.position,x+bw/2,87,bw-18,15,'#fff',2,700,'center');v.players.forEach((p,j)=>dot(x+bw/2+(j-(v.players.length-1)/2)*28,145,p,12))});
   ph.slice(0,3).forEach((v,i)=>{let x=20+i*(W-40)/3;wrap(v,x+5,213,(W-40)/3-23,13,accent,2,700);if(i<2)arrow(x+(W-40)/3-23,222,x+(W-40)/3-6,222,accent)});
   return;
 }
 txt(m.name+' · '+(attack?'АТАКА НА '+(t.zone==='A'?'А':'Б'):'ЗАЩИТА')+' · '+t.economy.toUpperCase(),30,29,21,accent,800);
 txt('Стартовые группы',30,65,21,'#e7eaf0',700);
 const margin=28,gap=20,bw=(W-2*margin-2*gap)/3;
 g.forEach((v,i)=>{let x=margin+i*(bw+gap);rect(x,90,bw,170,'#1d2730','#44525f');txt(v.label,x+bw/2,115,18,accent,700,'center');wrap(v.position,x+bw/2,143,bw-24,20,'#fff',2,700,'center');v.players.forEach((p,j)=>dot(x+bw/2+(j-(v.players.length-1)/2)*42,197,p,17));if(!v.players.length)txt('Цель',x+bw/2,197,18,accent,700,'center');wrap(v.task,x+bw/2,233,bw-20,15,'#aab8c5',1,600,'center')});
 const groupY=270;
 g.forEach((_,i)=>arrow(margin+bw/2+i*(bw+gap),groupY, W/2,304,accent,true));
 rect(170,306,W-340,72,'#27313b',accent);
 txt(attack?'ЦЕЛЬ: ПЛЭНТ '+(t.zone==='A'?'А':'Б'):'КОНТАКТ → ИНФОРМАЦИЯ → РОТАЦИЯ',W/2,328,21,accent,800,'center');
 wrap(attack?(t.economy==='Эко'?'Групповой размен · бомба последней':t.economy==='Пистолетный'?'Четверо вместе · фланговый страхует':'Смоки: '+m.cut+' · зачистка: '+m.clear):'Ротация '+m.rotate+' · опорник остаётся',W/2,351,W-380,16,'#e2e8ef',2,500,'center');
 txt('Порядок действий',30,407,21,'#e7eaf0',700);
 const pw=(W-56-3*22)/4;
 ph.forEach((v,i)=>{let x=28+i*(pw+22);rect(x,433,pw,94,'#1e2a33','#3e4d59');txt(String(i+1),x+17,453,19,accent,800);wrap(v,x+15,484,pw-26,17,'#e5e9f1',2,700);if(i<3)arrow(x+pw+3,480,x+pw+19,480,accent)});
 txt('●  Номер игрока = номер роли в тактике',30,557,16,'#bac6d3',600);txt('Условная схема · не координаты карты',W-30,585,15,'#9aa9b8',500,'right');
}
export function TacticDiagram({t,compact=false}:{t:Tactic,compact?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 const [png,setPng]=useState('');
 useEffect(()=>{if(ref.current){draw(ref.current,t,compact);if(!compact)setPng(ref.current.toDataURL('image/png'))}},[t,compact]);
 const download=()=>{if(!ref.current)return;const a=document.createElement('a');a.download=t.id+'-схема.png';a.href=ref.current.toDataURL('image/png');a.click()};
 return <div className={'tactic-diagram '+(compact?'diagram-compact':'diagram-full')}><canvas ref={ref} role="img" style={!compact&&png?{display:'none'}:undefined} aria-label={'Схема тактики: '+t.title+' · '+mapById(t.map).name}/>{!compact&&png&&<PhotoViewer src={png} alt={'Схема: '+t.title}/ >}{!compact&&<div className="diagram-caption"><span>Условная схема: группы, номера игроков и порядок действий. Не точные координаты карты.</span><button className="button secondary small" onClick={download}><Download size={16}/> Скачать PNG</button></div>}</div>
}
