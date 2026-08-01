const body=document.body;
const button=document.getElementById("themeBtn");

const themes=[
"theme1",
"theme2",
"theme3",
"theme4",
"theme5",
"theme6",
"theme7"
];

let current=0;

button.addEventListener("click",()=>{

current++;

if(current>=themes.length){
current=0;
}

body.className=themes[current];

});
