const birthday = new Date("July 8, 2026 00:00:00").getTime();

setInterval(()=>{

const now=new Date().getTime();

const distance=birthday-now;

const d=Math.floor(distance/(1000*60*60*24));
const h=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
const m=Math.floor((distance%(1000*60*60))/(1000*60));
const s=Math.floor((distance%(1000*60))/1000);

if(distance>0){
document.getElementById("timer").innerHTML=
`${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
}else{
document.getElementById("timer").innerHTML=
"🎉 Selamat Ulang Tahun Sayang ❤️";
}

},1000);

const text="08 July 2026 adalah hari spesialmu ❤️";
let i=0;

function typing(){

if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(typing,80);
}

}

typing();

const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let pieces=[];

function random(min,max){
return Math.random()*(max-min)+min;
}

function confetti(){

pieces=[];

for(let i=0;i<250;i++){

pieces.push({
x:random(0,canvas.width),
y:random(-500,0),
r:random(4,8),
d:random(10,30),
color:`hsl(${random(0,360)},100%,60%)`
});

}

animate();

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

pieces.forEach(p=>{

ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fillStyle=p.color;
ctx.fill();

p.y+=4;
p.x+=Math.sin(p.d);

});

requestAnimationFrame(animate);

}

document.getElementById("home").style.display = "none";
document.getElementById("gallery").style.display = "block";

// ==========================
// Background Music
// ==========================
const music = document.getElementById("bgMusic");

window.addEventListener("load", () => {
    music.volume = 0.5;

    music.play().catch(() => {
        // Browser memblokir autoplay
        document.body.addEventListener("click", () => {
            music.play();
        }, { once: true });
    });
});