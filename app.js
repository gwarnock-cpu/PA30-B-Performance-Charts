function PA(e,a){return e+(29.92-a)*1000;}

function run(){
 let e=+eEl.value,a=+aEl.value,t=+tEl.value,w=+wEl.value,wind=+windEl.value;
 let pa=PA(e,a);

 // simplified example output
 let result = 1200 + pa*0.05 + (w-3000)*0.2 - wind*5;

 simple.innerHTML = "TO Ground Roll: "+result.toFixed(0)+" ft";

 drawTrace(t,pa,w,wind,result);
}

function drawTrace(t,pa,w,wind,res){
 let c=document.getElementById('chart');
 let ctx=c.getContext('2d');
 ctx.clearRect(0,0,300,300);
 ctx.strokeStyle='#00ff88';
 ctx.beginPath();
 ctx.moveTo(20,280);             // temp start
 ctx.lineTo(20,200);             // vertical to PA
 ctx.lineTo(150,200);            // horizontal to 3600 line
 ctx.lineTo(180,160);            // weight slope
 ctx.lineTo(250,160);            // horizontal to wind
 ctx.lineTo(280,120);            // wind slope
 ctx.lineTo(280,60);             // final axis
 ctx.stroke();
}

const eEl=document.getElementById('e'),aEl=document.getElementById('a'),tEl=document.getElementById('t'),wEl=document.getElementById('w'),windEl=document.getElementById('wind'),simple=document.getElementById('simple');
