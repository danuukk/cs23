import raw from './lineups.json';
import {ruCallout} from './callouts';
export type Side='T'|'CT';
export type NadeType='Smoke'|'Flash'|'Molotov'|'HE'|'Instant'|'One-way';
export type Lineup={id:string;map:string;type:NadeType;side:Side;zone:string;from:string;to:string;keys:string[];command:string;source:string;sourceImage:string|null;image:string|null;purpose:string;difficulty:string;pro:boolean;checked:string;status:string;notes:string|null;official?:boolean;start?:number[];land?:number[];stand?:string;aim?:string;sourceKind?:string;spawnImage?:string;movement?:string;sourceDate?:string;sourceVideo?:string};
export const lineups=raw as Lineup[];
export const nadeTypes:NadeType[]=['Smoke','Flash','Molotov','HE','Instant','One-way'];
export const typeLabels:Record<NadeType,string>={Smoke:'Смок',Flash:'Флешка',Molotov:'Молотов',HE:'Хаешка (HE)',Instant:'Быстрый смок','One-way':'Односторонний смок'};
export const typeColors:Record<NadeType,string>={Smoke:'#b2c7d7',Flash:'#f6d46f',Molotov:'#ff8a50',HE:'#ec7777',Instant:'#80c9d7','One-way':'#a6a2f6'};
export type Anchor={label:string,x:number,y:number};
export type MapData={id:string;name:string;desc:string;tag:string;origin:[number,number,number];anchors:Anchor[];positions:Record<string,string[]>;primary:string;secondary:string;mid:string;ctA:string;ctB:string;ctMid:string;cut:string;clear:string;flash:string;flank:string;post:string;rotate:string;extra:string};
const anchor=(label:string,x:number,y:number)=>({label,x,y});
const mapsRaw:MapData[]=[
{id:'mirage',name:'Mirage',desc:'Контроль мида и выходы через A Ramp',tag:'Марокко',origin:[-3230,1713,5],anchors:[anchor('A',54,76),anchor('B',23,28),anchor('CT',28,70),anchor('T',87,36)],positions:{A:['A Ramp','Palace','Tetris','Default','Triple','Jungle','Stairs','CT','Ticket'],Mid:['Top Mid','Window','Connector','Short','Underpass','Chair'],B:['B Apps','Bench','Car','Market','Kitchen Door','Short']},primary:'A Ramp',secondary:'Palace',mid:'Top Mid / Connector',ctA:'Ticket / Stairs',ctB:'Market / Bench',ctMid:'Window',cut:'CT и Jungle',clear:'Under Palace и Tetris',flash:'A Site из Palace',flank:'Top Mid',post:'A Ramp и Palace; один держит Connector',rotate:'через Jungle и CT Spawn',extra:'держите одного в B Apps, чтобы задержать ротацию'},
{id:'dust2',name:'Dust II',desc:'Длинные дуэли и быстрые сплиты',tag:'Марокко',origin:[-2476,3239,4.4],anchors:[anchor('A',80,16),anchor('B',21,12),anchor('CT',62,21),anchor('T',39,91)],positions:{A:['Long','Long Doors','Pit','Blue','A Ramp','Goose','Short','Cross'],Mid:['Top Mid','Xbox','Mid Doors','Catwalk','CT Mid','Suicide'],B:['Upper Tunnels','Lower Tunnels','B Doors','Window','Fence','Back Plat']},primary:'Upper Tunnels',secondary:'Mid Doors',mid:'Xbox / Catwalk',ctA:'Long / Short',ctB:'B Plat / B Window',ctMid:'CT Mid',cut:'B Doors и Window',clear:'Fence и Back Plat',flash:'B Site из Upper Tunnels (сверить в источнике)',flank:'Lower Tunnels',post:'B Plat и Upper Tunnels; один следит за Doors',rotate:'через CT Mid',extra:'при отсутствии контроля мида пятёрка не выходит через Doors'},
{id:'inferno',name:'Inferno',desc:'Борьба за Banana и грамотная экономика гранат',tag:'Италия',origin:[-2087,3870,4.9],anchors:[anchor('A',81,69),anchor('B',49,22),anchor('CT',90,35),anchor('T',10,67)],positions:{A:['Pit','Apps','Balcony','Moto','Library','Arch','Short','Long'],Mid:['Second Mid','Mid','Boiler','Top Mid','Underpass'],B:['Banana','Car','Sandbags','Coffins','CT','Dark','New Box','Church']},primary:'Banana',secondary:'Car / Sandbags',mid:'Second Mid / Top Mid',ctA:'Pit / Arch',ctB:'Coffins / CT',ctMid:'Top Mid',cut:'CT и Coffins',clear:'Dark и New Box',flash:'выше Banana перед входом (сверить в источнике)',flank:'Second Mid',post:'Banana и New Box; один держит Church',rotate:'через CT Spawn и Arch',extra:'перед выходом дождитесь окончания раннего огня CT'},
{id:'nuke',name:'Nuke',desc:'Многоуровневые плейсы и контроль Outside',tag:'США',origin:[-3453,2887,7],anchors:[anchor('A',58,48),anchor('B',58,58),anchor('CT',82,45),anchor('T',19,54)],positions:{A:['Lobby','Hut','Squeaky','Rafters','Heaven','Vent','Main'],Mid:['Outside','Garage','T Red','CT Red','Silo','Secret'],B:['Ramp','Trophy','Control','Decon','Double Doors','Dark','Secret']},primary:'Lobby / Hut',secondary:'Squeaky',mid:'Outside / Garage',ctA:'Rafters / Heaven',ctB:'Ramp / B Site',ctMid:'Outside',cut:'Heaven и Main (сверить в источнике)',clear:'Hut Roof и Rafters',flash:'Hut из Lobby',flank:'Lobby / Trophy',post:'Hut, Squeaky и Main; один держит Vent',rotate:'через Heaven, Vent или Ramp по информации',extra:'игрок Outside показывает присутствие, но не открывается в одиночку'},
{id:'ancient',name:'Ancient',desc:'Контроль Donut, Cave и центральных проходов',tag:'Мексика',origin:[-2953,2164,5],anchors:[anchor('A',31,25),anchor('B',80,40),anchor('CT',51,17),anchor('T',49,87)],positions:{A:['A Main','Donut','Temple','Big Box','Default'],Mid:['Top Mid','Lower Mid','Donut','Cat Room','Jungle'],B:['Ruins','B Doors','Ramp','Cave','Wood','Pillar','CT Alley','Long']},primary:'Ruins / B Ramp',secondary:'Cave',mid:'Lower Mid / Donut',ctA:'Temple / Donut',ctB:'Cave / CT Alley',ctMid:'Top Mid',cut:'CT Alley и Cave',clear:'Wood и Pillar',flash:'B Site из Ruins',flank:'Lower Mid',post:'Ramp и Cave; один держит CT Alley',rotate:'через CT и Donut',extra:'не отдавайте Lower Mid до начала контакта на B'},
{id:'anubis',name:'Anubis',desc:'Сплиты через Water и Connector',tag:'Египет',origin:[-2796,3328,5.22],anchors:[anchor('CT',61,22),anchor('T',58,93)],positions:{A:['A Main','Heaven','Fountain','Platform','A Connector','Water'],Mid:['Bridge','Mid Doors','Canals','Water','Connector'],B:['B Main','Ruins','Temple','Pillar','Back Site','B Default']},primary:'Ruins / B Main',secondary:'Connector',mid:'Bridge / Mid Doors',ctA:'Heaven / A Main',ctB:'Temple / Pillar',ctMid:'Bridge',cut:'Temple и Connector (сверить в источнике)',clear:'B Pillar и Back Site',flash:'B Site из Ruins',flank:'Bridge',post:'B Main и Pillar; один держит Temple',rotate:'через CT Spawn и Connector по информации',extra:'игрок Water сообщает о проходе в Connector'},
{id:'cache',name:'Cache',desc:'Контроль Mid, Highway и классические сплиты',tag:'Украина',origin:[-2000,3250,5.5],anchors:[anchor('A',33,26),anchor('B',35,79),anchor('CT',10,47),anchor('T',89,59)],positions:{A:['A Main','Squeaky','Forklift','Quad','NBK','Truck','Highway'],Mid:['Garage','Boost','Connector','White Box','Highway'],B:['B Main','Sun Room','Checkers','Heaven','Tree','Headshot','Backsite']},primary:'A Main',secondary:'Squeaky',mid:'Garage / Highway',ctA:'Forklift / Truck',ctB:'Heaven / Checkers',ctMid:'White Box / Connector',cut:'Connector и Highway (сверить в источнике)',clear:'Forklift и NBK',flash:'A Main из A Main',flank:'Garage',post:'A Main и Squeaky; один держит Highway',rotate:'через Connector и CT',extra:'игрок Mid ограничивает выход CT с Highway перед атакой'}
];
export const maps:MapData[]=mapsRaw.map(m=>{
 const r=(s:string)=>ruCallout(m.id,s);
 return {...m,desc:r(m.desc).replace('через яма','через яму'),positions:Object.fromEntries(Object.entries(m.positions).map(([z,p])=>[z,p.map(r)])),primary:r(m.primary),secondary:r(m.secondary),mid:r(m.mid),ctA:r(m.ctA),ctB:r(m.ctB),ctMid:r(m.ctMid),cut:r(m.cut),clear:r(m.clear),flash:r(m.flash),flank:r(m.flank),post:r(m.post),rotate:r(m.rotate),extra:m.id==='mirage'?'Фланговый контролирует топ-мид до сигнала на выход':m.id==='nuke'?'Не открывайтесь на улицу в одиночку':r(m.extra)};
});
export const mapById=(id:string)=>maps.find(m=>m.id===id)||maps[0];
export const targetSite=(m:MapData)=>['dust2','inferno','ancient','anubis'].includes(m.id)?'B':'A';
export const poolSource='https://store.steampowered.com/news/posts/?appids=730&enddate=1784076119';
export const poolCheck='19 декабря 2026';
export const mapSource=(id:string)=>'https://cs2.gs/maps/'+(id==='dust2'?'dust-ii':id)+'/';
export const cover=(map:string)=>'/assets/'+map+'-scene.webp';
export const economy=['Полная закупка','Пистолетный','Форс-бай','Эко','Полуэко','Анти-эко'];
export type Tactic={id:string;map:string;side:Side;title:string;economy:string;roles:string[];steps:string[];utility:string;result:string;zone:string};
const attack=(m:MapData,round:string):Tactic=>{
 const zone=targetSite(m);
 const site=zone==='A'?'А':'Б';
 const base={id:m.id+'-t-'+economy.indexOf(round),map:m.id,side:'T' as Side,economy:round,zone};
 const roles=['Первый — '+m.primary+'; проверяет углы: '+m.clear+'.','Размен — следует за первым, размен и контроль ближних углов.','Поддержка — смоки на позиции: '+m.cut+'; затем флешка для первого.','Фланговый — '+m.flank+', слушает фланг и сообщает о ротации.','Бомба — ждёт сигнала об очистке, входит с разменом и ставит на '+site+'.'];
 const steps=['Контактная пара: '+m.primary+'. Поддержка и бомба: '+m.secondary+'. Фланговый: '+m.flank+'. '+m.extra+'.','По готовности игрок поддержки сначала даёт смоки на позиции: '+m.cut+'. Затем флешка: '+m.flash+'. Первый сообщает «иду» после раскрытия дыма.','Первый входит и проверяет углы: '+m.clear+'; второй идёт с интервалом для размена. Фланговый остаётся на позиции «'+m.flank+'» до подтверждённой ротации.','После очистки плэнта игрок с бомбой ставит под прикрытием. Остальные распределяются: '+m.post+'.'];
 const settings:Record<string,[string,string,string,string]>={
 'Полная закупка':['Подготовленный выход на '+site,'Два смока: '+m.cut+'; флешка и молотов для зачистки: '+m.clear+'.',steps[0],steps[3]],
 'Пистолетный':['Быстрый контакт на '+site,'Один комплект гранат у игрока поддержки, броня у контактной пары; покупка по деньгам.','Четверо вместе выходят через позицию «'+m.primary+'». Фланговый прикрывает позицию «'+m.flank+'».','Ставьте бомбу сразу после размена; не делайте одиночных перепиков. '+m.post+'.'],
 'Форс-бай':['Форс: '+m.primary,'В приоритете броня и оружие для ближних контактов; один смок и флешка.','Контактная тройка (первый, размен, бомба): '+m.primary+'. Поддержка: '+m.secondary+'. Фланговый: '+m.flank+'. Избегайте дальних дуэлей без гранаты.','Первый забирает выпавшее оружие, бомба ставится после контроля. '+m.post+'.'],
 'Эко':['Эко: групповой выход на '+site,'Без дорогих закупок; если уже есть флешка, используйте перед контактом.','Все идут до безопасной точки на позиции «'+m.primary+'». Последний следит за спиной. Цель — установка или подбор оружия.','Если проход закрыли дымом и огнём, подождите или переведите группу через '+m.mid+'. Не теряйте бомбу первой.'],
 'Полуэко':['Полуэко: поздний '+site,'Ограниченная закупка с сохранением денег на следующий полный раунд.','Контактная пара: '+m.primary+'. Поддержка с бомбой: '+m.secondary+'. Ожидайте информацию от игрока на позиции «'+m.flank+'» без дальних дуэлей. Сохраните гранату на финальный выход.','Используйте оставшийся смок для установки; '+m.post+'.'],
 'Анти-эко':['Анти-эко: зачистка '+site,'Молотов для зачистки: '+m.clear+'; флешка перед входом, смок на ротацию.','Первый и размен работают на позиции «'+m.primary+'», поддержка и бомба — «'+m.secondary+'». Фланговый: '+m.flank+'. Проверяйте укрытия до сближения.','Не преследуйте оставшихся соперников по одному. Играйте от бомбы: '+m.post+'.']
 };
 const [title,utility,first,last]=settings[round];
 return {...base,title,roles:round==='Эко'?['Первый — контакт на '+m.primary+'.','Второй — немедленный размен.','Третий — подбирает оружие и поддерживает контакт.','Четвёртый — прикрытие спины.','Пятый — бомба, входит после очистки.']:roles,utility,steps:round==='Эко'?[first,'Выходите по одному сигналу группой, не останавливаясь в узком проходе ради дальнего контакта.','Разменивайте первого и подбирайте оружие; если проход не открыт, не бросайте бомбу.',last]:[first,round==='Полная закупка'?steps[1]:'Согласуйте сигнал: если есть подходящий дым — перекройте опасный угол '+m.cut+'; при наличии флешки дайте её перед выходом.',steps[2],last],result:'Контролируйте бомбу; не выходите в одиночку после установки.'};
};
const defend=(m:MapData,round:string):Tactic=>{
 const base={id:m.id+'-ct-'+economy.indexOf(round),map:m.id,side:'CT' as Side,economy:round,zone:'A/B'};
 const roles=['А1 — '+m.ctA+', первый контакт.','А2 — поддержка А, готовит флешку и размен.','Мид — '+m.ctMid+', даёт информацию, не погибает первым.','Б1 — '+m.ctB+', основной опорник.','Б2 — поддержка Б; ротирует только по подтверждению.'];
 const early='А1 и Б1 задерживают контакт; А2 или Б2 дают ранний смок на вход. Игрок мида держит позицию «'+m.ctMid+'».';
 const rotate='Если замечена бомба или минимум трое на одном плэнте, свободный игрок ротирует: '+m.rotate+'; второй опорник страхует противоположный плэнт, пока нет подтверждения.';
 const post='Если плэнт потерян, отойдите из одиночных дуэлей, соберите ретейк. Проверьте углы: '+m.clear+'; действуйте с флешкой и разменом, если они доступны. Если времени или ресурсов не хватает, сохраните оружие.';
 const settings:Record<string,[string,string,string]>={
 'Полная закупка':['Базовая защита 2–1–2','Смок на вход, молотов для задержки, 2 флешки на поддержку и ретейк.',early],
 'Пистолетный':['Пистолетная защита 2–1–2','Один комплект гранат и набор для дефьюза при доступном бюджете.','А1 и А2 держат позицию «'+m.ctA+'» в паре; Б1 и Б2 — «'+m.ctB+'». Мид сообщает о контакте, не перепикивает в одиночку.'],
 'Форс-бай':['Форс: парные ближние позиции','Броня и доступное оружие; смок и флешка у игроков поддержки.','А и Б занимают ближние углы: '+m.ctA+' / '+m.ctB+'. Не открывайте длинную линию без размена; атакуйте только после контакта второго.'],
 'Эко':['Эко: контакт и быстрый сбор','Не закупайтесь сверх плана команды.','Трое готовят совместный контакт: '+m.ctB+'; один наблюдает А, один держит позицию «'+m.ctMid+'». После информации группа собирается для размена.'],
 'Полуэко':['Полуэко: задержка и размен','Оставьте средства на полноценный закуп; гранаты только если вписываются в план.','Соберите пары на позициях: '+m.ctA+' и '+m.ctB+'. Одна граната задерживает первый выход, остальные подключаются к повторному контакту.'],
 'Анти-эко':['Анти-эко: дистанция и контроль','Держите дистанцию, огненная граната и смок на узкий вход.','Займите позиции: '+m.ctA+' и '+m.ctB+'; не приближайтесь к узким проходам без напарника. Мид контролирует '+m.ctMid+' с укрытия.']
 };
 const [title,utility,first]=settings[round];
 return {...base,title,roles:round==='Эко'?['А1 — наблюдает подход А.','Б1 — контакт у '+m.ctB+'.','Б2 — размен Б1.','Мид — '+m.ctMid+', информация.','Б3 — третий игрок для группового контакта.']:roles,utility,steps:[first,'При раннем контакте отступайте под прикрытие напарника; занимайте новую позицию только с информацией и разменом.',rotate,post],result:'Сохраняйте перекрёстное прикрытие, избегайте преждевременной ротации.'};
};
export const tactics:Tactic[]=maps.flatMap(m=>economy.flatMap(round=>[attack(m,round),defend(m,round)]));
export const typeTitle=(type:NadeType)=>type==='Smoke'?'Смок':type==='Flash'?'Флешка':type==='Molotov'?'Молотов':type==='HE'?'HE':typeLabels[type];
export const ruFrom=(n:Lineup)=>ruCallout(n.map,n.from);
export const ruTo=(n:Lineup)=>ruCallout(n.map,n.to);
export const nameOf=(n:Lineup)=>typeTitle(n.type)+' на '+ruTo(n);
export const keyNames:Record<string,string>={'Left Click':'ЛКМ','Right Click':'ПКМ','Space':'Прыжок','Ctrl':'Присесть','W':'Вперёд','A':'Влево','S':'Назад','D':'Вправо'};
export const technique=(n:Lineup)=>n.keys.map(k=>keyNames[k]||k).join(' + ')+(n.movement?' · '+n.movement:'');
export function instruction(n:Lineup){return [
 'Встаньте на позицию: '+ruFrom(n)+'. '+(n.command?'В тренировке команда ниже выставит координаты и углы из источника.':'Сопоставьте старт с оригинальным кадром.'),
 'Увеличьте фото до 100% и совместите прицел с точкой на кадре.',
 'Бросок: '+technique(n)+'. '+(n.keys.includes('Space')?'Отпустите гранату при прыжке.':n.movement&&n.movement!=='Стоя на месте'?'Учтите движение, указанное автором кадра.':''),
 'Цель: '+ruTo(n)+'. Проверьте попадание в тренировке перед матчем.'];
}
