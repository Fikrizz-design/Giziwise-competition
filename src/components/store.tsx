"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { load, calc, stamp, dayKey, LIMIT } from "../lib/lib";
const C=createContext<any>(null);export const useApp=()=>useContext(C);
export function Provider({children}:any){
  const[prof,setProf]=useState(()=>load("gw_prof",null)),[log,setLog]=useState(()=>load("gw_log",[])),[water,setWater]=useState(()=>load("gw_water",{})),[favs,setFavs]=useState(()=>load("gw_favs",[]));
  useEffect(()=>{try{[["gw_prof",prof],["gw_log",log],["gw_water",water],["gw_favs",favs]].forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))}catch{}},[prof,log,water,favs]);
  const[theme,setThemeS]=useState(()=>{try{return localStorage.getItem("gw_theme")||"light"}catch{return"light"}}),[goalWater,setGoalWater]=useState(()=>load("gw_wgoal",2000));
  const setTheme=t=>{setThemeS(t);try{localStorage.setItem("gw_theme",t)}catch{}};
  useEffect(()=>{try{localStorage.setItem("gw_wgoal",JSON.stringify(goalWater))}catch{}},[goalWater]);
  useEffect(()=>{const mq=matchMedia("(prefers-color-scheme: dark)"),ap=()=>{const d=theme==="dark"||theme==="glass"||(theme==="auto"&&mq.matches);document.documentElement.classList.toggle("dark",d);document.documentElement.classList.toggle("glass",theme==="glass");document.querySelector('meta[name="theme-color"]')?.setAttribute("content",d?"#160F25":"#FFF4E4")};ap();mq.addEventListener?.("change",ap);return()=>mq.removeEventListener?.("change",ap)},[theme]);
  const[q,setQ]=useState(()=>load("gw_quota",{d:"",n:0})),used=q.d===dayKey(Date.now())?q.n:0;
  const spend=()=>{const d=dayKey(Date.now()),v={d,n:(q.d===d?q.n:0)+1};setQ(v);try{localStorage.setItem("gw_quota",JSON.stringify(v))}catch{}};
  const[toast,setToast]=useState(null),tm=useRef();const say=m=>{setToast({m,k:Date.now()});clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(null),1800)};
  const add=(e,d=dayKey(Date.now()))=>{say("Tersimpan di riwayat");setLog(l=>[{id:crypto.randomUUID(),t:stamp(d),...e},...l].sort((a,b)=>b.t-a.t).slice(0,500))};
  const toggleFav=x=>{say(favs.some(y=>y.name===x.name)?"Dihapus dari favorit":"Ditambah ke favorit");setFavs(f=>f.some(y=>y.name===x.name)?f.filter(y=>y.name!==x.name):[{name:x.name,k:x.k,p:x.p,c:x.c,f:x.f},...f])};
  return <C.Provider value={{used,spend,toast,say,prof,setProf,log,setLog,water,setWater,favs,setFavs,toggleFav,add,theme,setTheme,goalWater,setGoalWater,target:prof?.w?calc(prof):null}}>{children}</C.Provider>;
}
