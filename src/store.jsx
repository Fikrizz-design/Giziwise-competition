import { createContext, useContext, useEffect, useState } from "react";
import { load, calc, stamp, dayKey } from "./lib.js";
const C=createContext();export const useApp=()=>useContext(C);
export function Provider({children}){
  const[prof,setProf]=useState(()=>load("gw_prof",null)),[log,setLog]=useState(()=>load("gw_log",[])),[water,setWater]=useState(()=>load("gw_water",{})),[favs,setFavs]=useState(()=>load("gw_favs",[]));
  useEffect(()=>{try{[["gw_prof",prof],["gw_log",log],["gw_water",water],["gw_favs",favs]].forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))}catch{}},[prof,log,water,favs]);
  const add=(e,d=dayKey(Date.now()))=>setLog(l=>[{id:crypto.randomUUID(),t:stamp(d),...e},...l].sort((a,b)=>b.t-a.t).slice(0,500));
  const toggleFav=x=>setFavs(f=>f.some(y=>y.name===x.name)?f.filter(y=>y.name!==x.name):[{name:x.name,k:x.k,p:x.p,c:x.c,f:x.f},...f]);
  return <C.Provider value={{prof,setProf,log,setLog,water,setWater,favs,toggleFav,add,target:prof?.w?calc(prof):null}}>{children}</C.Provider>;
}
