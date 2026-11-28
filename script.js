const display=document.getElementById("display");
const buttons=document.querySelectorAll("button");

let string="";
let arr=Array.from(buttons);
let rn;
arr.forEach(button =>{

    button.addEventListener("click", (e)=>{

        if(e.target.innerHTML=="="){
            string=eval(string);
            display.value=string;
        }

        else if(e.target.innerHTML=="AC"){
            string="";
            display.value=string;




        }
        else if(e.target.innerHTML=="DEL"){

            string=string.substring(0,string.length-1);
            display.value=string;
        }


    else{
        string+=e.target.innerHTML;
        display.value=string;
    }
    });


    });

   const random=document.getElementById("random");

        random.onclick=function (){

            rn=Math.floor(Math.random()*100)+1;
            console.log(rn);
            display.value=rn;
            string="";


        }
    