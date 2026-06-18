let expression = "";
let memory = 0;

const result = document.getElementById("result");
const expDisplay = document.getElementById("expression");
const historyList = document.getElementById("historyList");
const message = document.getElementById("message");

window.onload = () => {

setTimeout(()=>{
document.getElementById("loader").style.display="none";
},1500);

loadHistory();

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
}
};

function append(value){
expression += value;
expDisplay.textContent = expression;
}

function clearDisplay(){
expression="";
result.value="";
expDisplay.textContent="";
message.textContent="";
}

function deleteLast(){
expression = expression.slice(0,-1);
expDisplay.textContent = expression;
}

function calculate(){

try{

if(expression.includes("/0")){
message.textContent="Cannot divide by zero";
return;
}

let answer = eval(expression);

result.value = answer;

saveHistory(expression + " = " + answer);

expression = answer.toString();

message.textContent="";

}catch{

message.textContent="Invalid Expression";
}
}

function copyResult(){

navigator.clipboard.writeText(result.value);

message.style.color="green";
message.textContent="Result Copied!";

setTimeout(()=>{
message.textContent="";
},2000);
}

function saveHistory(item){

let history = JSON.parse(localStorage.getItem("history")) || [];

history.unshift(item);

localStorage.setItem("history",JSON.stringify(history));

loadHistory();
}

function loadHistory(){

historyList.innerHTML="";

let history = JSON.parse(localStorage.getItem("history")) || [];

history.forEach(item=>{

let li=document.createElement("li");
li.textContent=item;
historyList.appendChild(li);

});
}

document.getElementById("clearHistory").addEventListener("click",()=>{

localStorage.removeItem("history");
loadHistory();

});

document.getElementById("themeToggle").addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
? "dark"
: "light"
);

});

function memoryAction(action){

let current = Number(result.value) || 0;

switch(action){

case "M+":
memory += current;
break;

case "M-":
memory -= current;
break;

case "MR":
result.value = memory;
break;

case "MC":
memory = 0;
break;
}
}

document.addEventListener("keydown",(e)=>{

if("0123456789+-*/.%".includes(e.key)){
append(e.key);
}

if(e.key==="Enter"){
calculate();
}

if(e.key==="Backspace"){
deleteLast();
}

if(e.key==="Escape"){
clearDisplay();
}
});