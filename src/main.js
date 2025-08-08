
const root = document.getElementById("root");
const btn = document.createElement("button");
const num = document.createElement("span");
btn.id = "myBtn";
root.appendChild(btn);
root.appendChild(num);
btn.innerText= "button";
num.innerText=0;

root.addEventListener("click",(event)=>{
    if(event.target.id === "myBtn"){
       const updateNum = parseInt(num.innerText)+1;
        num.innerText = updateNum;
    }
})