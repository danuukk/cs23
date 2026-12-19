import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {Maximize2,Plus,Minus,RotateCcw,X,Download} from 'lucide-react';

export function PhotoViewer({src,alt,centerGuide=false}:{src:string,alt:string,centerGuide?:boolean}){
 const [open,setOpen]=useState(false),[scale,setScale]=useState(0),[size,setSize]=useState({w:0,h:0}),[guide,setGuide]=useState(centerGuide);
 const [view,setView]=useState(0);
 const box=useRef<HTMLDivElement>(null);
 const drag=useRef<{x:number,y:number,l:number,t:number}|null>(null);
 useEffect(()=>{setOpen(false);setScale(0);setSize({w:0,h:0});setGuide(centerGuide)},[src,centerGuide]);
 useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);if(e.key==='+'||e.key==='=')setScale(v=>Math.min(4,(v||1)+.25));if(e.key==='-')setScale(v=>Math.max(.25,(v||1)-.25))};window.addEventListener('keydown',key);const observer=new ResizeObserver(()=>setView(box.current?.clientWidth||0));if(box.current)observer.observe(box.current);return()=>{observer.disconnect();window.removeEventListener('keydown',key);document.body.style.overflow=previous}},[open]);
 const onLoad=(e:React.SyntheticEvent<HTMLImageElement>)=>setSize({w:e.currentTarget.naturalWidth,h:e.currentTarget.naturalHeight});
 const fit=size.w&&view?Math.min(1,view/size.w):1;
 const zoom=scale||fit;
 const show=(mode=0)=>{setScale(mode);setOpen(true)};
 const adjust=(by:number)=>setScale(Math.max(.25,Math.min(4,zoom+by)));
 return <div className="photo-viewer">
  <button className="photo-preview" aria-label="Развернуть оригинальное фото" onClick={()=>show()}><img src={src} alt={alt} onLoad={onLoad}/>{guide&&<i className="photo-center-guide" aria-hidden="true"><b/><b/><b/><b/></i>}<span><Maximize2 size={16}/> Увеличить фото</span></button>
  <div className="photo-toolbar"><span>{size.w?size.w+' × '+size.h+' px':'Оригинальный кадр'}</span>{centerGuide&&<button className="button secondary small" onClick={()=>setGuide(g=>!g)}>{guide?'Скрыть центр':'Показать центр'}</button>}<button className="button secondary small" onClick={()=>show(1)}>1:1</button><button className="button secondary small" onClick={()=>show()}><Maximize2 size={16}/> На весь экран</button></div>
  {open&&createPortal(<div className="photo-modal" role="dialog" aria-modal="true" aria-label={alt} onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
    <div className="photo-modal-head"><strong>{alt}</strong><button className="icon-button" autoFocus aria-label="Закрыть фото" onClick={()=>setOpen(false)}><X size={25}/></button></div>
    <div className="photo-modal-tools">
      <button className="icon-button" onClick={()=>adjust(-.25)} aria-label="Уменьшить фото"><Minus size={20}/></button>
      <span>{Math.round(zoom*100)}%</span>
      <button className="icon-button" onClick={()=>adjust(.25)} aria-label="Увеличить фото"><Plus size={20}/></button>
      <button className="button secondary small" onClick={()=>setScale(1)}>1:1 · 100%</button>
      <button className="button secondary small" onClick={()=>{setScale(0);box.current?.scrollTo(0,0)}}><RotateCcw size={15}/> Вписать</button>
      {centerGuide&&<button className="button secondary small" onClick={()=>setGuide(g=>!g)}>{guide?'Скрыть центр':'Показать центр'}</button>}<a className="button secondary small" href={src} download><Download size={15}/> Сохранить</a>
    </div>
    <div className="photo-modal-scroll" ref={box} onPointerDown={e=>{if(e.pointerType==='touch')return;drag.current={x:e.clientX,y:e.clientY,l:e.currentTarget.scrollLeft,t:e.currentTarget.scrollTop};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{const d=drag.current;if(d){e.currentTarget.scrollLeft=d.l-(e.clientX-d.x);e.currentTarget.scrollTop=d.t-(e.clientY-d.y)}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
      <div className="photo-image-wrap" style={scale&&size.w?{width:size.w*scale,maxWidth:'none'}:{width:size.w||'auto',maxWidth:'100%'}}><img draggable={false} src={src} alt={alt} onLoad={onLoad} style={{width:'100%',height:'auto'}}/>{guide&&<i className="photo-center-guide" aria-hidden="true"><b/><b/><b/><b/></i>}</div>
    </div>
    <div className="photo-modal-note">Изображение без обрезки · перетаскивайте увеличенный кадр{centerGuide?' · зелёная отметка показывает центр изображения':''}</div>
  </div>,document.body)}
 </div>
}
