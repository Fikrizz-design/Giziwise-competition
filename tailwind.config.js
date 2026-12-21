const v=n=>`rgb(var(--c-${n}) / <alpha-value>)`;
export default{darkMode:"class",content:["./index.html","./src/**/*.{js,jsx}"],theme:{extend:{colors:{bg:v("bg"),card:v("card"),ink:v("ink"),pri:"#2563EB",mint:v("mint"),lilac:v("lilac"),peach:v("peach"),sky:v("sky"),rose:v("rose"),lemon:v("lemon")},fontFamily:{sans:['"Plus Jakarta Sans"',"sans-serif"]}}},plugins:[]};
