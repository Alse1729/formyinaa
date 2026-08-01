const no=document.getElementById('no');if(no){function mv(){no.style.left=Math.random()*(innerWidth-100)+'px';no.style.top=Math.random()*(innerHeight-50)+'px';}['mouseover','click','touchstart'].forEach(e=>no.addEventListener(e,x=>{x.preventDefault();mv();}));}
const y=document.getElementById('yes');if(y)y.onclick=()=>location='yes.html';
setInterval(()=>{let h=document.createElement('div');h.className='heart';h.textContent='❤️';h.style.left=Math.random()*100+'vw';h.style.fontSize=(12+Math.random()*20)+'px';document.body.appendChild(h);setTimeout(()=>h.remove(),8000)},300);
