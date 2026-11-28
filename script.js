const display=document.getElementById("display");
const buttons=document.querySelectorAll("#buttons button");
const historyList=document.getElementById("history-list");
 const random=document.getElementById("random");
   const clear=document.getElementById("clear");
let string="";
let arr=Array.from(buttons);
let rn;
arr.forEach(button =>{

    button.addEventListener("click", (e)=>{

        if(e.target.innerHTML=="="){
            let result=eval(string);
            const item=document.createElement("li")
            item.innerHTML=string + "=" + result;
            historyList.prepend(item);
            string="";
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

  

        random.onclick=function (){

            rn=Math.floor(Math.random()*100)+1;
            console.log(rn);
            display.value=rn;
            string="";


        }
        
      

       
        clear.onclick=function(){

            historyList.innerHTML="";
            display.value="";
            string="";

        }
    