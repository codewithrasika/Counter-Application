let increment=document.getElementById("increment");
let decrement=document.getElementById("decrement");
let reset=document.getElementById("reset");
let count=document.getElementById("count");

let counter=0;
let maxCount=10;
counter=0;

increment.addEventListener("click",()=>{
    if(counter<maxCount){
        counter++;
        count.innerText=counter;
    }
}
);

decrement.addEventListener("click",()=>{
    if(counter>0){
        counter--;
        count.innerText=counter;
    }
}
);

reset.addEventListener("click",()=>{
    counter=0;
    count.innerText=counter;
}
);