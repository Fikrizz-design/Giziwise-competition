const v=n=>`rgb(var(--c-${n}) / <alpha-value>)`;
import type { Config } from "tailwindcss";
const config: Config = {darkMode:"class",content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{colors:{bg:v("bg"),card:v("card"),ink:v("ink"),line:v("line"),pri:v("pri"),acc:v("acc"),mint:v("mint"),lilac:v("lilac"),peach:v("peach"),sky:v("sky"),rose:v("rose"),lemon:v("lemon")},fontFamily:{sans:['"Plus Jakarta Sans"',"sans-serif"],hd:['"Bricolage Grotesque"','"Plus Jakarta Sans"',"sans-serif"]}}},plugins:[]};
export default config;
