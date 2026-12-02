/* StayFocu5ed – Feiertags-Motive (Weihnachten, Silvester, Karneval, Ostern, Halloween), selbst gezeichnet */

var SF5H=(function(){
  var INK='#050a18',KEY='sf5-look',HEADS={"rc-hallo": [[0.56, 0.24, 0.56, -5]], "rc-hype": [[0.52, 0.25, 0.56, -8]], "rc-cool": [[0.44, 0.27, 0.6, -8]], "rc-herz": [[0.45, 0.27, 0.58, -8]], "rc-gg": [[0.42, 0.26, 0.58, -8]], "rc-lol": [[0.45, 0.27, 0.58, -12]], "rc-frage": [[0.42, 0.29, 0.58, -10]], "rc-idee": [[0.4, 0.3, 0.56, -8]], "rc-popcorn": [[0.42, 0.27, 0.62, -8]], "rc-lurk": [[0.47, 0.4, 0.6, -10]], "rc-schlaf": [[0.38, 0.33, 0.58, -14]], "rc-traenen": [[0.5, 0.27, 0.62, -6]], "rc-wut": [[0.46, 0.29, 0.6, -6]], "rc-rip": [[0.42, 0.29, 0.6, -8]], "rc-ban": [[0.46, 0.27, 0.6, -8]], "pg-hallo": [[0.62, 0.18, 0.58, 4]], "pg-hype": [[0.52, 0.18, 0.6, 0]], "pg-cool": [[0.45, 0.2, 0.62, -3]], "pg-herz": [[0.42, 0.2, 0.64, -4]], "pg-gg": [[0.44, 0.2, 0.56, 0]], "pg-lol": [[0.42, 0.22, 0.64, -6]], "pg-frage": [[0.52, 0.22, 0.66, -10]], "pg-idee": [[0.4, 0.22, 0.6, -10]], "pg-popcorn": [[0.44, 0.21, 0.66, -4]], "pg-lurk": [[0.46, 0.3, 0.6, 0]], "pg-schlaf": [[0.42, 0.25, 0.62, -10]], "pg-traenen": [[0.48, 0.2, 0.66, 0]], "pg-wut": [[0.5, 0.24, 0.62, 0]], "pg-rip": [[0.46, 0.2, 0.64, 0]], "pg-ban": [[0.32, 0.23, 0.56, -4]], "duo-hallo": [[0.3, 0.29, 0.42, -10], [0.77, 0.35, 0.36, 4]], "duo-hype": [[0.27, 0.45, 0.4, -4, 1], [0.74, 0.46, 0.36, 6, 1]], "duo-highfive": [[0.27, 0.33, 0.42, -8], [0.78, 0.33, 0.34, 4]], "duo-cool": [[0.3, 0.26, 0.44, -10], [0.76, 0.3, 0.36, 4]], "duo-herz": [[0.32, 0.27, 0.46, -8], [0.76, 0.33, 0.38, 4]], "duo-lol": [[0.28, 0.29, 0.44, -10], [0.78, 0.31, 0.36, 6]], "duo-sus": [[0.27, 0.44, 0.42, -8, 1], [0.76, 0.48, 0.36, 4, 1]], "duo-lurk": [[0.28, 0.36, 0.44, -6], [0.77, 0.36, 0.38, 0]], "duo-afk": [[0.24, 0.4, 0.4, -10], [0.76, 0.44, 0.36, 6]], "duo-rip": [[0.3, 0.26, 0.46, -6], [0.75, 0.32, 0.38, 4]], "n1": [[0.55, 0.2, 0.48, -4]], "nice": [[0.52, 0.18, 0.5, 0]], "nt": [[0.5, 0.22, 0.46, -4]], "tm-rc": [[0.52, 0.24, 0.5, 4]], "tm-pg": [[0.6, 0.24, 0.52, 6]]};
  // ---------- Look bestimmen
  function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,
    i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
  function auto(d){d=d||new Date();var y=d.getFullYear(),M=d.getMonth()+1,D=d.getDate(),day=864e5,t=new Date(y,M-1,D).getTime(),e=easter(y).getTime();
    if(M===12&&D<=26)return 'xmas';if((M===12&&D>=27)||(M===1&&D<=2))return 'newyear';
    if(t>=e-55*day&&t<=e-46*day)return 'carnival';if(t>=e-7*day&&t<=e+day)return 'easter';if(M===10&&D>=17)return 'halloween';return '';}
  var cur=null;  // Wahl im Speicher halten (klappt auch, wenn der Browser localStorage sperrt)
  function stored(){if(cur===null){try{cur=localStorage.getItem(KEY)||'';}catch(e){cur='';}}return cur;}
  function look(){var v=stored();return v==='auto'?auto():v;}
  function set(v){cur=v||'';try{localStorage.setItem(KEY,cur);}catch(e){}}
  // ---------- Hilfen
  function R(seed){var a=(seed*2654435761)>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
  function ink(ctx,w){ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke();}
  function poly(ctx,pts){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();}
  function star(ctx,x,y,r,n,inner){ctx.beginPath();for(var i=0;i<n*2;i++){var a=i*Math.PI/n-Math.PI/2,rr=i%2?r*inner:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}ctx.closePath();}
  var PAL={xmas:['#e3262e','#2fd06a','#ffdf00','#35b8ff'],newyear:['#ffdf00','#ffb000','#ff4fa3','#35b8ff','#2fd06a','#ffffff'],
    carnival:['#2fd06a','#ffdf00','#1d4fd0','#ff4fa3','#ff8a3d','#9b5cff'],easter:['#ff7eb0','#ffd23a','#5cc8ff','#7fe36a','#b48cff','#ff9a4a'],halloween:['#ff8a1f','#9b5cff','#2fd06a']};
  // ---------- Bausteine
  function snowflake(ctx,x,y,r,a){if(r<3.2){ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill();return;}
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.lineWidth=Math.max(1.2,r*.22);ctx.lineCap='round';
    for(var i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-r);ctx.moveTo(0,-r*.55);ctx.lineTo(r*.28,-r*.8);ctx.moveTo(0,-r*.55);ctx.lineTo(-r*.28,-r*.8);ctx.stroke();}ctx.restore();}
  function snow(ctx,W,H,t,n,area){var S=Math.min(W,H)/1080,r=R(77);ctx.save();ctx.fillStyle='rgba(255,255,255,.9)';ctx.strokeStyle='rgba(255,255,255,.9)';
    for(var i=0;i<n;i++){var x0=r()*W,y0=r()*H,sz=(r()<.18?5+r()*5:1.6+r()*2.6)*S*1.6,sp=(18+r()*40)*S,ph=r()*6.28;
      var y=(y0+t*sp)%(H*(area||1)),x=x0+Math.sin(t*.8+ph)*12*S;ctx.globalAlpha=.55+r()*.4;snowflake(ctx,x,y,sz,ph);}ctx.restore();}
  function drift(ctx,W,H,hb,side,len){var r=R(5+side),x0=side?W+12:-12,x1=side?W-len:len,d=side?-1:1;ctx.save();ctx.beginPath();ctx.moveTo(x0,H+6);ctx.lineTo(x0,H-hb*1.25);
    var n=4;for(var i=1;i<=n;i++){var u=i/n,xx=x0+d*Math.abs(x1-x0)*u,hh=hb*1.25*Math.pow(1-u,1.35)*(i<n?(.85+r()*.3):0),xm=x0+d*Math.abs(x1-x0)*(u-.5/n),hm=hb*1.25*Math.pow(1-u+.5/n,1.35)+hb*(.18+r()*.12);
      ctx.quadraticCurveTo(xm,H-hm,xx,H-hh);}ctx.lineTo(x1,H+6);ctx.closePath();
    var g=ctx.createLinearGradient(0,H-hb*1.5,0,H);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#cfe2ff');ctx.fillStyle=g;ctx.fill();ink(ctx,Math.max(3,hb*.08));
    ctx.beginPath();ctx.moveTo(x0+d*hb*.4,H-hb*.95);ctx.quadraticCurveTo(x0+d*Math.abs(x1-x0)*.35,H-hb*.75,x0+d*Math.abs(x1-x0)*.55,H-hb*.35);ctx.strokeStyle='rgba(150,180,225,.55)';ctx.lineWidth=Math.max(2,hb*.06);ctx.stroke();ctx.restore();}
  function lights(ctx,x0,x1,y,sag,n,size,seed){var r=R(seed||3),cols=PAL.xmas;ctx.save();ctx.lineWidth=Math.max(2,size*.18);ctx.strokeStyle='#1a2a14';
    var segs=Math.max(1,Math.round((x1-x0)/(sag*7))),sw=(x1-x0)/segs;ctx.beginPath();for(var s=0;s<segs;s++){var a=x0+s*sw;ctx.moveTo(a,y);ctx.quadraticCurveTo(a+sw/2,y+sag*2,a+sw,y);}ctx.stroke();
    for(var i=0;i<n;i++){var u=(i+.5)/n,xx=x0+u*(x1-x0),s2=Math.floor((xx-x0)/sw),lu=((xx-x0)-s2*sw)/sw,yy=y+sag*2*2*lu*(1-lu)*1.0,c=cols[i%cols.length];
      var gl=ctx.createRadialGradient(xx,yy+size*.9,0,xx,yy+size*.9,size*2.6);gl.addColorStop(0,c+'99');gl.addColorStop(1,c+'00');ctx.fillStyle=gl;ctx.fillRect(xx-size*2.6,yy-size*1.7,size*5.2,size*5.2);
      ctx.save();ctx.translate(xx,yy);ctx.rotate((r()-.5)*.5);ctx.fillStyle='#2b3a2a';ctx.fillRect(-size*.32,-size*.1,size*.64,size*.5);
      ctx.beginPath();ctx.ellipse(0,size*1.0,size*.5,size*.72,0,0,6.2832);ctx.fillStyle=c;ctx.fill();ink(ctx,Math.max(1.5,size*.14));
      ctx.beginPath();ctx.ellipse(-size*.16,size*.8,size*.12,size*.22,0,0,6.2832);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();ctx.restore();}ctx.restore();}
  function confetti(ctx,W,H,t,n,cols,seed,area){var S=Math.min(W,H)/1080,r=R(seed||11);ctx.save();
    for(var i=0;i<n;i++){var x=r()*W,y0=r()*H*(area||1),sp=(12+r()*30)*S,y=area?y0:(y0+t*sp)%H,a=r()*6.28+t*(r()-.5)*3,w=(7+r()*9)*S,h=(4+r()*5)*S;
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=cols[i%cols.length];ctx.globalAlpha=.75+r()*.25;ctx.fillRect(-w/2,-h/2,w,h);ctx.restore();}ctx.restore();}
  function streamer(ctx,x,y,len,dir,col,lw,seed){var r=R(seed);ctx.save();ctx.beginPath();ctx.moveTo(x,y);var px=x,py=y;
    for(var i=1;i<=28;i++){var u=i/28,nx=x+dir*len*.5*u+Math.sin(u*14+seed)*len*.08,ny=y+len*u;ctx.lineTo(nx,ny);px=nx;py=ny;}
    ctx.lineWidth=lw+lw*.7;ctx.strokeStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
  function firework(ctx,x,y,rad,col,rays,seed){var r=R(seed);ctx.save();ctx.lineCap='round';
    for(var i=0;i<rays;i++){var a=i/rays*6.2832+r()*.1,r0=rad*.18,r1=rad*(.75+r()*.25);var g=ctx.createLinearGradient(x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1);
      g.addColorStop(0,col+'00');g.addColorStop(1,col);ctx.strokeStyle=g;ctx.lineWidth=Math.max(2,rad*.035);ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);ctx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);ctx.stroke();
      ctx.fillStyle=col;ctx.beginPath();ctx.arc(x+Math.cos(a)*(r1+rad*.07),y+Math.sin(a)*(r1+rad*.07),Math.max(1.5,rad*.025),0,6.2832);ctx.fill();}
    ctx.fillStyle='#fff';star(ctx,x,y,rad*.09,4,.35);ctx.fill();ctx.restore();}
  function bunting(ctx,x0,x1,y,sag,fl,seed){var r=R(seed||4),cols=PAL.carnival,segs=Math.max(1,Math.round((x1-x0)/(fl*9))),sw=(x1-x0)/segs;ctx.save();
    ctx.beginPath();for(var s=0;s<segs;s++){var a=x0+s*sw;ctx.moveTo(a,y);ctx.quadraticCurveTo(a+sw/2,y+sag*2,a+sw,y);}ctx.lineWidth=Math.max(2,fl*.09);ctx.strokeStyle=INK;ctx.stroke();
    var n=Math.round((x1-x0)/(fl*1.25));for(var i=0;i<n;i++){var xx=x0+(i+.5)/n*(x1-x0),s2=Math.min(segs-1,Math.floor((xx-x0)/sw)),lu=((xx-x0)-s2*sw)/sw,yy=y+sag*4*lu*(1-lu);
      var sl=(sag*4*(1-2*lu))/sw;ctx.save();ctx.translate(xx,yy);ctx.rotate(Math.atan(sl)*.8);poly(ctx,[[-fl*.48,0],[fl*.48,0],[0,fl*1.05]]);ctx.fillStyle=cols[i%cols.length];ctx.fill();ink(ctx,Math.max(2,fl*.08));ctx.restore();}ctx.restore();}
  function egg(ctx,x,y,h,col,pat,rot,seed){var w=h*.74;ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);
    ctx.beginPath();ctx.moveTo(0,-h/2);ctx.bezierCurveTo(w*.62,-h/2,w*.62,h/2,0,h/2);ctx.bezierCurveTo(-w*.62,h/2,-w*.62,-h/2,0,-h/2);ctx.closePath();ctx.fillStyle=col;ctx.fill();
    ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.fillStyle='rgba(255,255,255,.85)';ctx.lineWidth=h*.06;
    if(pat===0){ctx.beginPath();for(var i=0;i<=8;i++){var xx=-w*.6+i*w*.15;ctx.lineTo(xx,(i%2?-1:1)*h*.06);}ctx.stroke();ctx.beginPath();for(var j=0;j<=8;j++){var x2=-w*.6+j*w*.15;ctx.lineTo(x2,h*.22+(j%2?-1:1)*h*.05);}ctx.stroke();}
    else if(pat===1){for(var k=0;k<7;k++){ctx.beginPath();ctx.arc((k%3-1)*w*.28,(Math.floor(k/3)-1)*h*.26,h*.05,0,6.2832);ctx.fill();}}
    else{ctx.fillRect(-w,-h*.12,w*2,h*.1);ctx.fillRect(-w,h*.1,w*2,h*.07);}
    ctx.restore();ctx.beginPath();ctx.moveTo(0,-h/2);ctx.bezierCurveTo(w*.62,-h/2,w*.62,h/2,0,h/2);ctx.bezierCurveTo(-w*.62,h/2,-w*.62,-h/2,0,-h/2);ink(ctx,Math.max(2,h*.07));
    ctx.beginPath();ctx.ellipse(-w*.18,-h*.22,w*.08,h*.12,-.3,0,6.2832);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();ctx.restore();}
  function grassBand(ctx,x0,x1,yb,hb,seed){var r=R(seed||9);ctx.save();ctx.beginPath();ctx.moveTo(x0,yb+5);var x=x0;ctx.lineTo(x,yb-hb*.45);
    while(x<x1){var bw=hb*(.3+r()*.3),bh=hb*(.55+r()*.5);ctx.lineTo(x+bw*.5,yb-hb*.45-bh);ctx.lineTo(x+bw,yb-hb*.45);x+=bw;}ctx.lineTo(x1,yb+5);ctx.closePath();
    var g=ctx.createLinearGradient(0,yb-hb*1.6,0,yb);g.addColorStop(0,'#6fe04a');g.addColorStop(1,'#1f8a30');ctx.fillStyle=g;ctx.fill();ink(ctx,Math.max(1.6,hb*.05));ctx.restore();}
  function grass(ctx,W,H,hb,seed){grassBand(ctx,-10,W+10,H,hb,seed);}
  function eggGarland(ctx,x0,x1,y,sag,eh,seed){var r=R(seed||6),segs=Math.max(1,Math.round((x1-x0)/(eh*7))),sw=(x1-x0)/segs;ctx.save();
    ctx.beginPath();for(var s=0;s<segs;s++){var a=x0+s*sw;ctx.moveTo(a,y);ctx.quadraticCurveTo(a+sw/2,y+sag*2,a+sw,y);}ctx.lineWidth=Math.max(2,eh*.06);ctx.strokeStyle=INK;ctx.stroke();
    var n=Math.round((x1-x0)/(eh*1.55));for(var i=0;i<n;i++){var xx=x0+(i+.5)/n*(x1-x0),s2=Math.min(segs-1,Math.floor((xx-x0)/sw)),lu=((xx-x0)-s2*sw)/sw,yy=y+sag*4*lu*(1-lu);
      ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx,yy+eh*.16);ctx.lineWidth=Math.max(1.5,eh*.05);ctx.strokeStyle=INK;ctx.stroke();
      egg(ctx,xx,yy+eh*.66,eh,PAL.easter[i%6],i%3,(r()-.5)*.35,i);}ctx.restore();}
  function starGarland(ctx,x0,x1,y,sag,sz,seed){var r=R(seed||2),segs=Math.max(1,Math.round((x1-x0)/(sz*14))),sw=(x1-x0)/segs;ctx.save();
    ctx.beginPath();for(var s=0;s<segs;s++){var a=x0+s*sw;ctx.moveTo(a,y);ctx.quadraticCurveTo(a+sw/2,y+sag*2,a+sw,y);}ctx.lineWidth=Math.max(2,sz*.2);ctx.strokeStyle=INK;ctx.stroke();
    var n=Math.round((x1-x0)/(sz*3.4));for(var i=0;i<n;i++){var xx=x0+(i+.5)/n*(x1-x0),s2=Math.min(segs-1,Math.floor((xx-x0)/sw)),lu=((xx-x0)-s2*sw)/sw,yy=y+sag*4*lu*(1-lu),drop=(i%2)*sz*.7+sz*.25;
      ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx,yy+drop);ctx.lineWidth=Math.max(1.5,sz*.14);ctx.strokeStyle=INK;ctx.stroke();
      ctx.save();ctx.translate(xx,yy+drop+sz*.75);ctx.rotate((r()-.5)*.6);star(ctx,0,0,sz,5,.5);ctx.fillStyle=['#ffdf00','#e8edf7','#ff4fa3','#35b8ff'][i%4];ctx.fill();ink(ctx,Math.max(1.5,sz*.17));
      ctx.beginPath();ctx.arc(-sz*.18,-sz*.2,sz*.12,0,6.2832);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fill();ctx.restore();}ctx.restore();}
  function curl(ctx,x,y,r,turns,col,lw){ctx.save();ctx.beginPath();for(var i=0;i<=70;i++){var t=i/70,a=t*turns*6.2832,rr=r*(1-t*.7),px=x+Math.cos(a)*rr+t*r*1.8,py=y+Math.sin(a)*rr*.62+t*r*.5;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
    ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=lw*1.9;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
  function flower(ctx,x,y,s,col){ctx.save();ctx.translate(x,y);for(var i=0;i<5;i++){ctx.rotate(Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-s*.45,s*.26,s*.4,0,0,6.2832);ctx.fillStyle=col;ctx.fill();ink(ctx,Math.max(1.2,s*.08));}
    ctx.beginPath();ctx.arc(0,0,s*.22,0,6.2832);ctx.fillStyle='#ffdf00';ctx.fill();ink(ctx,Math.max(1.2,s*.08));ctx.restore();}
  function bat(ctx,x,y,s,flap,col){col=col||'#120a1e';ctx.save();ctx.translate(x,y);ctx.scale(1,.75+.25*flap);ctx.beginPath();ctx.moveTo(0,-s*.12);
    ctx.quadraticCurveTo(s*.22,-s*.4,s*.95,-s*.3);ctx.quadraticCurveTo(s*.78,-s*.12,s*.82,s*.05);ctx.quadraticCurveTo(s*.62,-s*.05,s*.52,s*.12);ctx.quadraticCurveTo(s*.4,0,s*.25,s*.16);
    ctx.quadraticCurveTo(s*.12,s*.06,0,s*.2);ctx.quadraticCurveTo(-s*.12,s*.06,-s*.25,s*.16);ctx.quadraticCurveTo(-s*.4,0,-s*.52,s*.12);ctx.quadraticCurveTo(-s*.62,-s*.05,-s*.82,s*.05);
    ctx.quadraticCurveTo(-s*.78,-s*.12,-s*.95,-s*.3);ctx.quadraticCurveTo(-s*.22,-s*.4,0,-s*.12);ctx.closePath();ctx.fillStyle=col;ctx.fill();if(col==='#120a1e'){ctx.lineJoin='round';ctx.lineWidth=Math.max(1.5,s*.045);ctx.strokeStyle='rgba(185,150,255,.75)';ctx.stroke();}
    ctx.beginPath();ctx.moveTo(-s*.12,-s*.16);ctx.lineTo(-s*.08,-s*.32);ctx.lineTo(-s*.02,-s*.18);ctx.moveTo(s*.12,-s*.16);ctx.lineTo(s*.08,-s*.32);ctx.lineTo(s*.02,-s*.18);ctx.fillStyle=col;ctx.fill();
    ctx.fillStyle='#ffdf00';ctx.beginPath();ctx.arc(-s*.05,-s*.08,s*.025,0,6.2832);ctx.arc(s*.05,-s*.08,s*.025,0,6.2832);ctx.fill();ctx.restore();}
  function web(ctx,x,y,s,dx,dy){ctx.save();ctx.strokeStyle='rgba(235,240,255,.78)';ctx.lineWidth=Math.max(1.2,s*.012);var n=6,rings=5;
    for(var i=0;i<=n;i++){var a=i/n*Math.PI/2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*Math.cos(a)*s,y+dy*Math.sin(a)*s);ctx.stroke();}
    for(var k=1;k<=rings;k++){var rr=s*k/rings;ctx.beginPath();for(var j=0;j<=n;j++){var a1=j/n*Math.PI/2,px=x+dx*Math.cos(a1)*rr,py=y+dy*Math.sin(a1)*rr;
      if(j===0)ctx.moveTo(px,py);else{var a0=(j-.5)/n*Math.PI/2,qx=x+dx*Math.cos(a0)*rr*.86,qy=y+dy*Math.sin(a0)*rr*.86;ctx.quadraticCurveTo(qx,qy,px,py);}}ctx.stroke();}ctx.restore();}
  function spider(ctx,x,y,s,thread){ctx.save();ctx.strokeStyle='rgba(235,240,255,.75)';ctx.lineWidth=Math.max(1,s*.04);ctx.beginPath();ctx.moveTo(x,y-thread);ctx.lineTo(x,y);ctx.stroke();
    ctx.strokeStyle='#120a1e';ctx.lineWidth=Math.max(1.5,s*.09);for(var i=0;i<4;i++){var a=.35+i*.32;ctx.beginPath();ctx.moveTo(x,y+s*.3);ctx.quadraticCurveTo(x+s*.6*Math.cos(a-.5),y+s*.3-s*.4,x+s*.9*Math.cos(a-.4),y+s*.3+s*.5*Math.sin(a));ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,y+s*.3);ctx.quadraticCurveTo(x-s*.6*Math.cos(a-.5),y+s*.3-s*.4,x-s*.9*Math.cos(a-.4),y+s*.3+s*.5*Math.sin(a));ctx.stroke();}
    ctx.fillStyle='#120a1e';ctx.beginPath();ctx.ellipse(x,y+s*.32,s*.3,s*.36,0,0,6.2832);ctx.fill();ctx.beginPath();ctx.arc(x,y,s*.2,0,6.2832);ctx.fill();
    ctx.fillStyle='#ff8a1f';ctx.beginPath();ctx.arc(x-s*.07,y-s*.02,s*.05,0,6.2832);ctx.arc(x+s*.07,y-s*.02,s*.05,0,6.2832);ctx.fill();ctx.restore();}
  function pumpkin(ctx,x,y,s,face){ctx.save();ctx.translate(x,y);var lw=Math.max(2,s*.06);
    ctx.fillStyle='#2f7a2a';ctx.beginPath();ctx.moveTo(-s*.06,-s*.42);ctx.quadraticCurveTo(-s*.02,-s*.62,s*.12,-s*.68);ctx.lineTo(s*.16,-s*.58);ctx.quadraticCurveTo(s*.06,-s*.54,s*.06,-s*.42);ctx.closePath();ctx.fill();ink(ctx,lw*.8);
    [[-.32,.36],[.32,.36],[-.14,.42],[.14,.42],[0,.44]].forEach(function(p,i){ctx.beginPath();ctx.ellipse(p[0]*s,0,p[1]*s,s*.45,0,0,6.2832);ctx.fillStyle=i<2?'#e06a10':'#ff8a1f';ctx.fill();ink(ctx,lw);});
    if(face){ctx.fillStyle='#ffdf00';poly(ctx,[[-s*.24,-s*.1],[-s*.08,-s*.1],[-s*.16,-s*.24]]);ctx.fill();poly(ctx,[[s*.24,-s*.1],[s*.08,-s*.1],[s*.16,-s*.24]]);ctx.fill();
      ctx.beginPath();ctx.moveTo(-s*.28,s*.08);ctx.lineTo(-s*.14,s*.16);ctx.lineTo(-s*.06,s*.08);ctx.lineTo(s*.04,s*.17);ctx.lineTo(s*.12,s*.08);ctx.lineTo(s*.28,s*.12);ctx.quadraticCurveTo(s*.02,s*.36,-s*.28,s*.08);ctx.closePath();ctx.fill();}
    ctx.restore();}
  function hollyLeaf(ctx,L,lw){var w=L*.21,pts=[];for(var k=0;k<=10;k++){var t=k/10,hw=w*Math.pow(Math.sin(Math.PI*t),.75),r=k===0||k===10?0:(k%2?hw*1.28:hw*.7);pts.push([L*t,-r]);}
    for(var j=9;j>=1;j--){var t2=j/10,hw2=w*Math.pow(Math.sin(Math.PI*t2),.75),r2=j%2?hw2*1.28:hw2*.7;pts.push([L*t2,r2]);}
    ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++){var p=pts[i],q=pts[i-1];ctx.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2*.82,p[0],p[1]);}ctx.closePath();
    var g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'#2fbf55');g.addColorStop(1,'#13702d');ctx.fillStyle=g;ctx.fill();ink(ctx,lw);
    ctx.beginPath();ctx.moveTo(L*.08,0);ctx.quadraticCurveTo(L*.5,-w*.12,L*.9,0);ctx.strokeStyle='rgba(5,10,24,.55)';ctx.lineWidth=lw*.7;ctx.stroke();}
  function holly(ctx,x,y,s,rot){var lw=Math.max(1.6,s*.06);ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);
    [[-2.5,1],[-.55,.92],[-1.55,.8]].forEach(function(d){ctx.save();ctx.rotate(d[0]);hollyLeaf(ctx,s*d[1],lw);ctx.restore();});
    [[0,0],[s*.2,s*.06],[s*.06,s*.2]].forEach(function(p){ctx.beginPath();ctx.arc(p[0],p[1],s*.13,0,6.2832);ctx.fillStyle='#e3262e';ctx.fill();ink(ctx,lw);
      ctx.beginPath();ctx.arc(p[0]-s*.04,p[1]-s*.04,s*.035,0,6.2832);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fill();});ctx.restore();}
  // ---------- Szenen-Deko hinter dem Inhalt
  function bg(ctx,W,H,t){var L=look();if(!L)return;t=t||0;var S=Math.min(W,H)/1080,A=W*H/(1080*1920);ctx.save();
    if(L==='xmas'){snow(ctx,W,H,t,Math.round(120*A));lights(ctx,-20,W+20,-8*S,20*S,Math.round(W/(66*S)),14*S,3);drift(ctx,W,H,58*S,0,W*.3);drift(ctx,W,H,52*S,1,W*.28);}
    else if(L==='newyear'){var r=R(21),n=W>H?4:5;for(var i=0;i<n;i++)firework(ctx,W*(.1+.8*(i+.5)/n)+(r()-.5)*W*.08,H*(.07+r()*.3),(120+r()*90)*S,PAL.newyear[i%5],22,i+3);
      confetti(ctx,W,H,t,Math.round(90*A),PAL.newyear,5);streamer(ctx,W*.04,-10*S,260*S,1,'#ffdf00',9*S,2);streamer(ctx,W*.96,-10*S,260*S,-1,'#ff4fa3',9*S,5);}
    else if(L==='carnival'){confetti(ctx,W,H,t,Math.round(140*A),PAL.carnival,7);
      for(var j=0;j<4;j++)streamer(ctx,W*(.12+.25*j),-10*S,(200+j*40)*S,j%2?1:-1,PAL.carnival[j],8*S,j+11);bunting(ctx,-20,W+20,-4*S,24*S,46*S,4);}
    else if(L==='easter'){var r2=R(31);for(var k=0;k<Math.round(18*A);k++)flower(ctx,r2()*W,H*.12+r2()*H*.75,(14+r2()*12)*S,PAL.easter[k%6]);
      eggGarland(ctx,-20,W+20,-6*S,20*S,42*S,6);grass(ctx,W,H,44*S,9);
      [[.04,80,0],[.1,64,1],[.9,66,2],[.96,82,3]].forEach(function(e,q){egg(ctx,W*e[0],H-46*S,e[1]*S,PAL.easter[(q*2+1)%6],e[2]%3,(r2()-.5)*.5,q);});
      grass(ctx,W,H,18*S,12);}
    else if(L==='halloween'){var r3=R(41);for(var b=0;b<Math.round(9*Math.sqrt(A));b++){var fl=Math.abs(Math.sin(t*9+b));bat(ctx,r3()*W,H*(.05+r3()*.42),(40+r3()*36)*S,fl);}
      web(ctx,0,0,230*S,1,1);web(ctx,W,0,230*S,-1,1);spider(ctx,150*S,150*S,30*S,150*S);
      var fg=ctx.createLinearGradient(0,H*.82,0,H);fg.addColorStop(0,'rgba(190,170,255,0)');fg.addColorStop(1,'rgba(190,170,255,.28)');ctx.fillStyle=fg;ctx.fillRect(0,H*.82,W,H*.18);
      pumpkin(ctx,58*S,H-50*S,84*S,true);pumpkin(ctx,W-56*S,H-46*S,74*S,true);pumpkin(ctx,128*S,H-30*S,44*S,false);}
    ctx.restore();}
  // ---------- Panel-Kopf (nach dem Rahmen, vor Figuren und Titel)
  function header(ctx,x,y,w,h,spots){var L=look();if(!L)return;spots=spots||[0,0];var fl=spots[0]||0,fr=spots[1]||0;ctx.save();
    if(L==='xmas'){var r=R(6),top=y+14;ctx.beginPath();ctx.moveTo(x-4,top);var xx=x-4;while(xx<x+w+4){var nx=Math.min(x+w+4,xx+18+r()*26);ctx.quadraticCurveTo((xx+nx)/2,y-12-r()*8,nx,y+2+r()*6);xx=nx;}
      ctx.lineTo(x+w+4,top);[[x+w*.9,18],[x+w*.71,13],[x+w*.43,22],[x+w*.18,15]].forEach(function(p){ctx.lineTo(p[0]+9,top);ctx.quadraticCurveTo(p[0]+9,top+p[1],p[0],top+p[1]);ctx.quadraticCurveTo(p[0]-9,top+p[1],p[0]-9,top);});
      ctx.lineTo(x-4,top);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();ink(ctx,4.5);
      ctx.globalAlpha=.5;ctx.fillStyle='#fff';ctx.strokeStyle='#fff';var r2=R(8);for(var i=0;i<22;i++)snowflake(ctx,x+r2()*w,y+28+r2()*(h-40),1.6+r2()*2.6,0);}
    else if(L==='newyear'){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);ctx.globalAlpha=.8;confetti(ctx,w,h,0,22,PAL.newyear,8,1);ctx.restore();starGarland(ctx,x-4,x+w+4,y+1,7,12,3);}
    else if(L==='carnival'){bunting(ctx,x,x+w,y+2,9,26,5);}
    else if(L==='easter'){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();grassBand(ctx,x-6,x+w+6,y+h,18,7);ctx.restore();eggGarland(ctx,x-4,x+w+4,y+1,6,24,4);}
    else if(L==='halloween'){var cs=fr&&!fl?[1]:fl&&!fr?[0]:[0,1];cs.forEach(function(c){web(ctx,c?x+w:x,y,92,c?-1:1,1);});
      if(cs.length===1)spider(ctx,cs[0]?x+w-112:x+112,y+46,11,42);}
    ctx.restore();}
  function cardBg(ctx,x,y,w,h){var L=look();if(!L)return;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();var r=R(13);
    if(L==='xmas'){ctx.fillStyle='rgba(255,255,255,.16)';ctx.strokeStyle='rgba(255,255,255,.16)';for(var i=0;i<34;i++)snowflake(ctx,x+r()*w,y+r()*h,1.8+r()*5,r()*3);}
    else if(L==='newyear'){ctx.globalAlpha=.22;firework(ctx,x+w-70,y+h-80,90,'#ffdf00',18,2);firework(ctx,x+60,y+70,60,'#ff4fa3',16,4);}
    else if(L==='carnival'){ctx.globalAlpha=.3;for(var j=0;j<40;j++){ctx.save();ctx.translate(x+r()*w,y+r()*h);ctx.rotate(r()*6);ctx.fillStyle=PAL.carnival[j%6];ctx.fillRect(-5,-3,10,6);ctx.restore();}}
    else if(L==='easter'){ctx.globalAlpha=.16;for(var k=0;k<12;k++)flower(ctx,x+r()*w,y+r()*h,10+r()*8,'#ffffff');}
    else if(L==='halloween'){ctx.globalAlpha=.3;for(var b=0;b<7;b++)bat(ctx,x+r()*w,y+r()*h*.9,26+r()*16,.5,'#9b5cff');}
    ctx.restore();}
  function card(ctx,x,y,w,h){var L=look();if(!L)return;ctx.save();var cx=x+w-18,cy=y+h-10;
    if(L==='xmas')holly(ctx,cx-4,cy-4,52,0);
    else if(L==='newyear'){ctx.save();ctx.translate(cx-6,cy-10);ctx.rotate(-.2);star(ctx,0,0,26,5,.46);ctx.fillStyle='#ffdf00';ctx.fill();ink(ctx,4);ctx.restore();
      ctx.save();ctx.translate(cx-40,cy+2);ctx.rotate(.25);star(ctx,0,0,14,5,.46);ctx.fillStyle='#e8edf7';ctx.fill();ink(ctx,3);ctx.restore();
      ctx.fillStyle='#ffdf00';[[cx-30,cy-30,3],[cx+12,cy-36,2.5],[cx-52,cy-18,2]].forEach(function(p){star(ctx,p[0],p[1],p[2]*3,4,.3);ctx.fill();});}
    else if(L==='carnival'){curl(ctx,cx-50,cy-20,15,2.1,'#ff4fa3',5);curl(ctx,cx-28,cy-2,12,1.8,'#2fd06a',5);
      [[cx-4,cy-34,'#ffdf00',.4],[cx+6,cy-14,'#1d4fd0',-.5],[cx-62,cy+2,'#ff8a3d',.9]].forEach(function(p){ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(p[3]);ctx.fillStyle=p[2];ctx.fillRect(-6,-4,12,8);ctx.lineWidth=2;ctx.strokeStyle=INK;ctx.strokeRect(-6,-4,12,8);ctx.restore();});}
    else if(L==='easter'){grassBand(ctx,cx-62,cx+14,cy+10,16,4);egg(ctx,cx-34,cy-12,46,'#ffb3c7',0,-.25,1);egg(ctx,cx-2,cy-6,38,'#a6e3ff',1,.3,2);}
    else if(L==='halloween'){pumpkin(ctx,cx-8,cy-12,54,true);}
    ctx.restore();}
  // ---------- Mützen und Hüte (Ursprung = Mitte der Krempe, bw = Krempenbreite)
  function hatSanta(ctx,bw){var lw=Math.max(2,bw*.04);
    ctx.beginPath();ctx.moveTo(-bw*.45,-bw*.02);ctx.bezierCurveTo(-bw*.47,-bw*.36,-bw*.2,-bw*.6,bw*.1,-bw*.6);ctx.bezierCurveTo(bw*.36,-bw*.6,bw*.56,-bw*.48,bw*.64,-bw*.24);
    ctx.bezierCurveTo(bw*.55,-bw*.3,bw*.45,-bw*.32,bw*.37,-bw*.3);ctx.bezierCurveTo(bw*.42,-bw*.2,bw*.45,-bw*.1,bw*.45,-bw*.02);ctx.closePath();
    var g=ctx.createLinearGradient(-bw*.4,-bw*.5,bw*.5,0);g.addColorStop(0,'#ff4040');g.addColorStop(1,'#b3111a');ctx.fillStyle=g;ctx.fill();ink(ctx,lw);
    ctx.beginPath();ctx.moveTo(-bw*.3,-bw*.3);ctx.quadraticCurveTo(-bw*.16,-bw*.5,bw*.12,-bw*.52);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=lw*1.1;ctx.stroke();
    ctx.beginPath();ctx.moveTo(bw*.37,-bw*.3);ctx.quadraticCurveTo(bw*.3,-bw*.4,bw*.16,-bw*.44);ctx.strokeStyle='rgba(5,10,24,.45)';ctx.lineWidth=lw*.8;ctx.stroke();
    ctx.beginPath();ctx.arc(bw*.64,-bw*.22,bw*.1,0,6.2832);ctx.fillStyle='#fff';ctx.fill();ink(ctx,lw);
    ctx.beginPath();ctx.arc(bw*.61,-bw*.25,bw*.035,0,6.2832);ctx.fillStyle='#dbe6ff';ctx.fill();
    fur(ctx,-bw*.52,-bw*.1,bw*1.04,bw*.2,lw);}
  function fur(ctx,x,y,w,h,lw){var r=R(Math.round(w));ctx.beginPath();ctx.moveTo(x+h*.4,y);var n=9;
    for(var i=1;i<=n;i++){var px=x+h*.4+(w-h*.8)*i/n;ctx.quadraticCurveTo(px-(w-h*.8)/n/2,y-h*.22-r()*h*.1,px,y);}ctx.quadraticCurveTo(x+w+h*.2,y+h*.5,x+w-h*.4,y+h);
    for(var j=n-1;j>=0;j--){var qx=x+h*.4+(w-h*.8)*j/n;ctx.quadraticCurveTo(qx+(w-h*.8)/n/2,y+h+h*.22+r()*h*.1,qx,y+h);}ctx.quadraticCurveTo(x-h*.2,y+h*.5,x+h*.4,y);ctx.closePath();
    ctx.fillStyle='#ffffff';ctx.fill();ink(ctx,lw);ctx.beginPath();ctx.moveTo(x+h*.6,y+h*.74);ctx.lineTo(x+w-h*.6,y+h*.74);ctx.strokeStyle='rgba(170,190,225,.75)';ctx.lineWidth=lw*.8;ctx.stroke();}
  function hatParty(ctx,bw){var lw=Math.max(2,bw*.04),b=bw*.26,ht=bw*.58;ctx.save();ctx.translate(bw*.08,-bw*.2);ctx.rotate(.22);
    poly(ctx,[[-b,0],[b,0],[0,-ht]]);ctx.fillStyle='#1d4fd0';ctx.fill();ctx.save();ctx.clip();
    for(var i=-2;i<8;i++){var yy=-ht*.16*i;ctx.beginPath();ctx.moveTo(-b*2,yy);ctx.lineTo(b*2,yy-b*.8);ctx.lineTo(b*2,yy-b*.8-ht*.07);ctx.lineTo(-b*2,yy-ht*.07);ctx.closePath();ctx.fillStyle=i%2?'#ffdf00':'#ff4fa3';ctx.fill();}
    for(var d=0;d<6;d++){ctx.beginPath();ctx.arc((d%3-1)*b*.5,-ht*(.25+.18*Math.floor(d/3))-((d%3)*ht*.05),bw*.022,0,6.2832);ctx.fillStyle='#fff';ctx.fill();}
    ctx.restore();poly(ctx,[[-b,0],[b,0],[0,-ht]]);ink(ctx,lw);
    for(var k=0;k<9;k++){var a=-Math.PI/2+(k-4)*.34;ctx.beginPath();ctx.moveTo(0,-ht);ctx.lineTo(Math.cos(a)*bw*.15,-ht+Math.sin(a)*bw*.15);ctx.strokeStyle=INK;ctx.lineWidth=lw*1.9;ctx.stroke();
      ctx.strokeStyle=['#ffdf00','#2fd06a','#35b8ff'][k%3];ctx.lineWidth=lw*1.1;ctx.stroke();}
    ctx.beginPath();ctx.arc(0,-ht,bw*.05,0,6.2832);ctx.fillStyle='#ffdf00';ctx.fill();ink(ctx,lw*.8);
    ctx.beginPath();ctx.ellipse(0,0,b*1.06,bw*.045,0,0,6.2832);ctx.fillStyle='#ffdf00';ctx.fill();ink(ctx,lw*.9);ctx.restore();}
  function hatJester(ctx,bw){var lw=Math.max(2,bw*.04);
    function lobe(p,col){ctx.beginPath();ctx.moveTo(p[0][0]*bw,p[0][1]*bw);ctx.bezierCurveTo(p[1][0]*bw,p[1][1]*bw,p[2][0]*bw,p[2][1]*bw,p[3][0]*bw,p[3][1]*bw);
      ctx.bezierCurveTo(p[4][0]*bw,p[4][1]*bw,p[5][0]*bw,p[5][1]*bw,p[6][0]*bw,p[6][1]*bw);ctx.closePath();ctx.fillStyle=col;ctx.fill();ink(ctx,lw);}
    function bell(x,y){ctx.beginPath();ctx.arc(x*bw,y*bw,bw*.065,0,6.2832);ctx.fillStyle='#ffd23a';ctx.fill();ink(ctx,lw*.9);
      ctx.beginPath();ctx.moveTo((x-.03)*bw,(y+.015)*bw);ctx.lineTo((x+.03)*bw,(y+.015)*bw);ctx.strokeStyle=INK;ctx.lineWidth=lw*.7;ctx.stroke();
      ctx.beginPath();ctx.arc((x-.02)*bw,(y-.025)*bw,bw*.018,0,6.2832);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fill();}
    lobe([[-.5,-.06],[-.58,-.2],[-.66,-.3],[-.76,-.32],[-.66,-.54],[-.32,-.64],[-.1,-.08]],'#2fd06a');
    lobe([[.5,-.06],[.58,-.2],[.66,-.3],[.76,-.32],[.66,-.54],[.32,-.64],[.1,-.08]],'#ffdf00');
    lobe([[-.22,-.07],[-.27,-.4],[-.1,-.68],[.12,-.76],[.05,-.6],[.24,-.38],[.22,-.07]],'#1d4fd0');
    ctx.beginPath();ctx.moveTo(-bw*.14,-bw*.3);ctx.quadraticCurveTo(-bw*.1,-bw*.52,bw*.02,-bw*.64);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=lw;ctx.stroke();
    bell(-.77,-.31);bell(.77,-.31);bell(.13,-.76);
    ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-bw*.5,-bw*.1,bw,bw*.18,bw*.05);else ctx.rect(-bw*.5,-bw*.1,bw,bw*.18);ctx.fillStyle='#ffffff';ctx.fill();ink(ctx,lw);
    for(var i=0;i<5;i++){var cx=-bw*.36+i*bw*.18;ctx.beginPath();ctx.moveTo(cx,-bw*.07);ctx.lineTo(cx+bw*.05,-bw*.01);ctx.lineTo(cx,bw*.05);ctx.lineTo(cx-bw*.05,-bw*.01);ctx.closePath();
      ctx.fillStyle=['#e3262e','#2fd06a','#1d4fd0','#ffdf00','#e3262e'][i];ctx.fill();ctx.lineWidth=lw*.6;ctx.strokeStyle=INK;ctx.stroke();}}
  function hatBunny(ctx,bw){var lw=Math.max(2,bw*.04);[-1,1].forEach(function(s){ctx.save();ctx.translate(s*bw*.18,-bw*.2);ctx.rotate(s*.26);
      ctx.beginPath();ctx.ellipse(0,-bw*.26,bw*.11,bw*.27,0,0,6.2832);ctx.fillStyle='#f6f6fa';ctx.fill();ink(ctx,lw);
      ctx.beginPath();ctx.ellipse(0,-bw*.25,bw*.055,bw*.19,0,0,6.2832);ctx.fillStyle='#ffb3c7';ctx.fill();ctx.restore();});
    ctx.beginPath();ctx.ellipse(0,-bw*.02,bw*.5,bw*.22,0,Math.PI*1.06,Math.PI*1.94);ctx.strokeStyle=INK;ctx.lineWidth=bw*.1;ctx.lineCap='round';ctx.stroke();ctx.strokeStyle='#ff6f9f';ctx.lineWidth=bw*.055;ctx.stroke();}
  function hatWitch(ctx,bw){var lw=Math.max(2,bw*.04);ctx.save();ctx.translate(0,-bw*.05);
    ctx.beginPath();ctx.ellipse(0,0,bw*.66,bw*.13,0,0,6.2832);ctx.fillStyle='#3d1f6b';ctx.fill();ink(ctx,lw);
    ctx.beginPath();ctx.moveTo(-bw*.3,-bw*.02);ctx.bezierCurveTo(-bw*.2,-bw*.34,-bw*.1,-bw*.56,bw*.04,-bw*.7);ctx.quadraticCurveTo(bw*.2,-bw*.76,bw*.4,-bw*.64);
    ctx.quadraticCurveTo(bw*.22,-bw*.62,bw*.15,-bw*.52);ctx.bezierCurveTo(bw*.2,-bw*.32,bw*.28,-bw*.16,bw*.3,-bw*.02);ctx.closePath();
    var g=ctx.createLinearGradient(-bw*.3,0,bw*.3,0);g.addColorStop(0,'#7b45c4');g.addColorStop(1,'#3d1f6b');ctx.fillStyle=g;ctx.fill();ink(ctx,lw);
    ctx.beginPath();ctx.moveTo(-bw*.295,-bw*.05);ctx.lineTo(bw*.295,-bw*.05);ctx.lineTo(bw*.27,-bw*.15);ctx.lineTo(-bw*.26,-bw*.15);ctx.closePath();ctx.fillStyle='#ff8a1f';ctx.fill();ink(ctx,lw*.8);
    ctx.beginPath();ctx.rect(-bw*.065,-bw*.165,bw*.13,bw*.13);ctx.fillStyle='#ffdf00';ctx.fill();ink(ctx,lw*.7);ctx.restore();}
  var HATS={xmas:hatSanta,newyear:hatParty,carnival:hatJester,easter:hatBunny,halloween:hatWitch};
  // Hut einmal pro Größe in eine eigene Fläche zeichnen, damit er einen sauberen Schlagschatten bekommt wie die Figur
  var hatCache=new Map();
  function hatImg(L,bw){var key=L+'|'+Math.round(bw*2)/2;if(hatCache.has(key))return hatCache.get(key);
    var c=document.createElement('canvas');c.width=Math.max(2,Math.ceil(bw*2.1));c.height=Math.max(2,Math.ceil(bw*1.3));var x=c.getContext('2d'),r={c:c,ox:c.width/2,oy:bw*1.05};
    x.translate(r.ox,r.oy);HATS[L](x,bw);if(hatCache.size>120)hatCache.clear();hatCache.set(key,r);return r;}
  // phase 1 = Mützen, die hinter der Figur liegen (wenn über dem Kopf Schrift im Emote steht), sonst davor
  function hat(ctx,key,x,y,w,h,flip,sh,phase){var L=look(),A=HEADS[key];if(!HATS[L]||!A)return;
    A.forEach(function(a){var bw=a[2]*w;if(bw<6||(a[4]?1:0)!==(phase||0))return;ctx.save();var hx=flip?x+(1-a[0])*w:x+a[0]*w,hy=y+a[1]*h;ctx.translate(hx,hy);ctx.rotate((flip?-a[3]:a[3])*Math.PI/180);if(flip)ctx.scale(-1,1);
      var im=hatImg(L,bw);if(sh){ctx.shadowColor=sh[2]||'rgba(5,10,24,.6)';ctx.shadowOffsetX=sh[0];ctx.shadowOffsetY=sh[1];ctx.shadowBlur=sh[3]||0;}
      ctx.drawImage(im.c,-im.ox,-im.oy);ctx.restore();});}
  var compCache=new Map();
  function compose(img,h){var L=look(),A=HEADS[img&&img.sfk];if(!HATS[L]||!A)return null;var w=img.naturalWidth*h/img.naturalHeight,key=img.sfk+'|'+L+'|'+Math.round(h*2)/2;
    if(compCache.has(key))return compCache.get(key);var x0=0,y0=0,x1=w;
    A.forEach(function(a){var bw=a[2]*w,hx=a[0]*w,hy=a[1]*h;x0=Math.min(x0,hx-1.1*bw);x1=Math.max(x1,hx+1.1*bw);y0=Math.min(y0,hy-1.1*bw);});
    var c=document.createElement('canvas');c.width=Math.ceil(x1-x0);c.height=Math.ceil(h-y0);var g=c.getContext('2d'),dx=-x0,dy=-y0;hat(g,img.sfk,dx,dy,w,h,false,null,1);g.drawImage(img,dx,dy,w,h);hat(g,img.sfk,dx,dy,w,h,false,null,0);
    c.sfid='cmp|'+key;var r={c:c,dx:dx,dy:dy,w:w,h:h};if(compCache.size>40)compCache.clear();compCache.set(key,r);return r;}
  // Wie weit ragt der Hut über die Oberkante einer Figur hinaus (Anteil der Figurenhöhe)?
  var TOP={xmas:.68,newyear:.95,carnival:.88,easter:.78,halloween:.88};
  function overK(key,ratio){var T=TOP[look()],A=HEADS[key];if(!T||!A)return 0;var m=0;A.forEach(function(a){m=Math.max(m,T*a[2]*ratio-a[1]);});return Math.max(0,m);}
  // größte Figurenhöhe ≤ h (Unterkante bleibt), bei der der Hut höchstens room px über die bisherige Oberkante ragt
  function fitH(img,h,room){if(!img||!img.sfk)return h;var k=overK(img.sfk,img.naturalWidth/img.naturalHeight);return k<=0?h:Math.min(h,(room+h)/(1+k));}
  function hasHats(){return !!HATS[look()];}
  function lift(){return look()?40:0;}
  // Auswahlfelder in allen Werkzeugen gleich halten und offene Werkzeuge neu zeichnen
  var subs=[],NAMES={'':'Normal',xmas:'Weihnachten',newyear:'Silvester',carnival:'Karneval',easter:'Ostern',halloween:'Halloween'};
  function onChange(fn){subs.push(fn);}
  function sync(){var v=stored(),a=auto();Array.prototype.forEach.call(document.querySelectorAll('select.sf5-look'),function(s){var o=s.querySelector('option[value=auto]');
      if(o)o.textContent='Automatisch nach Datum (gerade: '+NAMES[a]+')';s.value=v;});}
  function bind(){function h(e){var t=e.target;if(!t||!t.classList||!t.classList.contains('sf5-look'))return;if(t.value===stored())return;set(t.value);sync();
      subs.forEach(function(fn){try{fn();}catch(err){console.error(err);}});}
    document.addEventListener('input',h,true);document.addEventListener('change',h,true);sync();}
  return {look:look,auto:auto,set:set,stored:stored,bg:bg,header:header,card:card,cardBg:cardBg,hat:hat,compose:compose,fitH:fitH,overK:overK,hasHats:hasHats,lift:lift,onChange:onChange,bind:bind,sync:sync,easter:easter,HEADS:HEADS,
    P:{R:R,ink:ink,star:star,PAL:PAL,snowflake:snowflake,snow:snow,drift:drift,lights:lights,confetti:confetti,streamer:streamer,firework:firework,bunting:bunting,starGarland:starGarland,eggGarland:eggGarland,egg:egg,grass:grass,grassBand:grassBand,flower:flower,bat:bat,web:web,spider:spider,pumpkin:pumpkin,holly:holly,curl:curl,hatImg:hatImg,HATS:HATS}};
})();

(function(){
  'use strict';
  // StayFocu5ed – Feiertags-Motive für die Overlay-Szenen. Look kommt aus dem Widget-Feld „holiday“ (Standard: automatisch nach Datum)
  var H=window.SF5H;if(!H)return;
  var P=H.P,POSE={"26963:S3/H6qgZaaRhICQ4QAAAAAA=":[0.4,0.3,0.62,-12],"29735:YfJto52R1aZIFu82lx4AAAAA":[0.42,0.3,0.6,-13],"20471:gWmXDXpMMwVhM/wMgScYAAAA":[0.42,0.19,0.7,-3],"28471:UZnXpICtoAtqxwxQsAAAAAAA":[0.47,0.27,0.58,-10],"19235:cz7CaDv1+MEtvXHQAAAAAAA=":[0.44,0.21,0.7,0],"21023:mXbxWvanyoYARt6AAAAAAA==":[0.42,0.24,0.66,-4],"21607:9ULO+EXRod9Tyjb6VVZBIAAA":[0.6,0.19,0.7,4],"11287:1K9AI00Qa5qNmtY8gAAAAA==":[0.45,0.55,0.62,-8],"16599:0T+pSi/lh/YBkaPbQAAAAA==":[0.4,0.3,0.62,-12],"19055:TGIxlAAAAAAABEKbAAAAAA==":[0.42,0.3,0.6,-13],"16867:hbbWkyg5gOSB9fviA2ceAAA=":[0.42,0.27,0.62,-11],"18119:xZECxrmLtwm9rLkgAAAAAA==":[0.47,0.27,0.58,-10],"17179:g2jdDx0IyXMHDl6D1wgAAAA=":[0.4,0.3,0.64,-12],"15391:ykRgBB75jp7GGEHgAAAAAA==":[0.4,0.3,0.64,-12],"17607:pIij0+UBRigVuQBLVYAAAA==":[0.55,0.29,0.6,-12],"15663:7tPIT4u4LwWNO1d81t0/gAAA":[0.44,0.21,0.7,0],"16023:RW6a0AAAqBVQ1RKKQf2AAAAA":[0.42,0.19,0.7,-3],"17051:ZeWL+h0RQ/DnHLmqAAAAAAA=":[0.42,0.24,0.66,-4],"17351:zRVbyn/nKsQa4wVutf4AAAAA":[0.6,0.19,0.7,4],"22267:hBKrx6LDEZwSjFfQAAAAAAA=":[0.4,0.23,0.66,-2],"22203:BAAAGM/vRfs0dLggAAAAAAA=":[0.36,0.32,0.62,-18],"20939:7pjQrMFFRHNMWopwUpAAAAA=":[0.4,0.3,0.62,-12],"27115:7yVlQALzNuZKcAP6AAAAAAA=":[0.38,0.3,0.62,-12],"22375:wCLwAz1DfwTl4c7MYAAAAA==":[0.55,0.29,0.6,-12],"22855:fr9TfAApWDVKIAqCAAAAAA==":[0.42,0.29,0.62,-12],"24099:CBK+8BrLGVTLYafRpAZ4zAA=":[0.42,0.3,0.6,-13],"22703:n1rhDtMjwCLuFP0IAw0AAA==":[0.47,0.27,0.58,-10],"16991:bvC/GkWuzMJ/xfO3ScARiAAA":[0.44,0.2,0.72,0],"19479:9HaoL86Rm19tX7c5tE3AAAAA":[0.4,0.3,0.64,-12],"21015:1PUL6EQtHTR9MiyDCEAAAA==":[0.42,0.28,0.62,-11],"21591:oenT2soQCfF58kn4wBQAAAAA":[0.4,0.3,0.64,-12]};
  var PARAM=new URLSearchParams(location.search).get('look'),path=location.pathname,FMT=path.indexOf('9x16')>=0?'9x16':'16x9';
  var PAGE=(path.match(/(start|pause|ende|chatting|ingame|alerts)\.html/)||[])[1]||'start',SCENE=/^(start|pause|ende)$/.test(PAGE);
  var cur=null,obs=null,bg=null,raf=0,born=performance.now(),ms=0;
  function resolve(v){v=String(v==null||v===''?'auto':v);if(v==='off')return '';if(v==='auto')return H.auto();return P.HATS[v]?v:'';}
  function css(){if(document.getElementById('sfh-css'))return;var s=document.createElement('style');s.id='sfh-css';
    s.textContent='canvas.sfh{position:absolute;display:block;pointer-events:none;opacity:0;max-width:none}canvas.sfh.on{opacity:1}'+
      'canvas.sfh-cap{position:absolute;display:block;pointer-events:none;animation:sfhIn .8s ease-out both}'+
      'canvas#sfh-bg{position:absolute;left:0;top:0;pointer-events:none;animation:sfhIn 1.2s ease-out both}@keyframes sfhIn{from{opacity:0}to{opacity:1}}';
    document.head.appendChild(s);}

  // ---------- Mützen auf den Posen von Waschbär und Pinguin
  function fp(s){return s.length+':'+s.slice(-24);}
  function hat(img){
    if(!cur||img.__sfh)return;var src=img.getAttribute('src')||'';if(src.slice(0,5)!=='data:')return;var A=POSE[fp(src)];if(!A)return;
    var st=img.style,x=parseFloat(st.left),y=parseFloat(st.top),w=parseFloat(st.width),h=parseFloat(st.height);if(!(w>0&&h>0)||isNaN(x)||isNaN(y))return;
    var bw=A[2]*w,hi=P.hatImg(cur,bw),S=Math.ceil(Math.hypot(hi.c.width,hi.c.height)),cv=document.createElement('canvas');
    cv.width=S;cv.height=S;var g=cv.getContext('2d');g.translate(S/2,S/2);g.rotate(A[3]*Math.PI/180);g.drawImage(hi.c,-hi.ox,-hi.oy);
    var k=img.getAttribute('data-k');cv.className='sfh'+(!k||img.classList.contains('on')?' on':'');if(k)cv.setAttribute('data-k',k);
    cv.style.cssText='left:'+(x+A[0]*w-S/2).toFixed(1)+'px;top:'+(y+A[1]*h-S/2).toFixed(1)+'px;width:'+S+'px;height:'+S+'px';
    img.parentNode.insertBefore(cv,img.nextSibling);img.__sfh=cv;}

  // ---------- Deko auf Kamera-, Spiel- und Chat-Rahmen (liegt im Rahmen ganz unten, Schrift und Schilder bleiben davor)
  function snowCap(c,x,y,w,b){var r=P.R(Math.round(w)),base=y+b+3;c.beginPath();c.moveTo(x-4,base);var xx=x-4;
    while(xx<x+w+4){var nx=Math.min(x+w+4,xx+20+r()*28);c.quadraticCurveTo((xx+nx)/2,y-16-r()*8,nx,y-2+r()*5);xx=nx;}
    c.lineTo(x+w+4,base);[[.93,16],[.74,12],[.47,20],[.2,14]].forEach(function(p){var px=x+w*p[0];c.lineTo(px+9,base);c.quadraticCurveTo(px+9,base+p[1],px,base+p[1]);c.quadraticCurveTo(px-9,base+p[1],px-9,base);});
    c.lineTo(x-4,base);c.closePath();var g=c.createLinearGradient(0,y-16,0,base+20);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#d9e8ff');c.fillStyle=g;c.fill();
    c.lineJoin='round';c.lineWidth=4.5;c.strokeStyle='#050a18';c.stroke();}
  function frameDecor(c,x,y,w,b){
    if(cur==='xmas')snowCap(c,x,y,w,b);
    else if(cur==='newyear')P.starGarland(c,x-4,x+w+4,y+b*.5,7,12,3);
    else if(cur==='carnival')P.bunting(c,x,x+w,y+b*.5,9,26,5);
    else if(cur==='easter')P.eggGarland(c,x-4,x+w+4,y+b*.5,6,24,4);
    else if(cur==='halloween'){P.web(c,x+w,y+b,96,-1,1);P.spider(c,x+w-118,y+b+44,11,42);}}
  function cap(el){
    if(!cur||el.__sfc)return;var b=parseFloat(getComputedStyle(el).borderTopWidth)||0,w=el.offsetWidth;if(w<40)return;
    var pad=16,top=34,dn=96,cv=document.createElement('canvas');cv.width=w+2*pad;cv.height=top+dn;cv.className='sfh-cap';
    cv.style.cssText='left:'+(-b-pad)+'px;top:'+(-b-top)+'px;width:'+(w+2*pad)+'px;height:'+(top+dn)+'px';
    frameDecor(cv.getContext('2d'),pad,top,w,b);el.insertBefore(cv,el.firstChild);el.__sfc=cv;}

  // ---------- Hintergrund: ruhige Szenen-Deko, animiert (liegt hinter Figuren, Schrift und Kästen)
  function bulbs(W,S){var x0=-20,x1=W+20,y=-8*S,sag=20*S,n=Math.round(W/(66*S)),size=14*S,segs=Math.max(1,Math.round((x1-x0)/(sag*7))),sw=(x1-x0)/segs,out=[];
    for(var i=0;i<n;i++){var u=(i+.5)/n,xx=x0+u*(x1-x0),s2=Math.floor((xx-x0)/sw),lu=((xx-x0)-s2*sw)/sw;out.push([xx,y+sag*4*lu*(1-lu)+size,P.PAL.xmas[i%4]]);}return out;}
  function staticLayer(){var W=bg.W,Hh=bg.H,S=bg.S,c0=document.createElement('canvas');c0.width=W;c0.height=Hh;var c=c0.getContext('2d');
    if(!SCENE)return null;
    if(cur==='xmas'){P.lights(c,-20,W+20,-8*S,20*S,Math.round(W/(66*S)),14*S,3);P.drift(c,W,Hh,58*S,0,W*.3);P.drift(c,W,Hh,52*S,1,W*.28);}
    else if(cur==='newyear'){P.starGarland(c,-20,W+20,-6*S,14*S,18*S,3);P.streamer(c,W*.03,-10*S,250*S,1,'#ffdf00',9*S,2);P.streamer(c,W*.97,-10*S,250*S,-1,'#ff4fa3',9*S,5);}
    else if(cur==='carnival'){P.bunting(c,-20,W+20,-4*S,24*S,46*S,4);for(var j=0;j<4;j++)P.streamer(c,W*(.08+.28*j),-10*S,(190+j*30)*S,j%2?1:-1,P.PAL.carnival[j],8*S,j+11);}
    else if(cur==='easter'){P.eggGarland(c,-20,W+20,-6*S,20*S,42*S,6);var r=P.R(31);
      [[.035,84],[.1,66],[.9,68],[.965,86]].forEach(function(e,q){P.egg(c,W*e[0],Hh-44*S,e[1]*S,P.PAL.easter[(q*2+1)%6],q%3,(r()-.5)*.5,q);});}
    else if(cur==='halloween'){P.web(c,0,0,230*S,1,1);P.web(c,W,0,230*S,-1,1);
      var fg=c.createLinearGradient(0,Hh*.84,0,Hh);fg.addColorStop(0,'rgba(190,170,255,0)');fg.addColorStop(1,'rgba(190,170,255,.26)');c.fillStyle=fg;c.fillRect(0,Hh*.84,W,Hh*.16);
      P.pumpkin(c,58*S,Hh-50*S,84*S,true);P.pumpkin(c,W-56*S,Hh-46*S,74*S,true);P.pumpkin(c,128*S,Hh-30*S,44*S,false);}
    return c0;}
  var FW=[];
  function fireworks(c,t){var W=bg.W,Hh=bg.H,S=bg.S,top=FMT==='9x16'?.26:.4;
    while(FW.length<3){var last=FW.length?FW[FW.length-1].t0:t-1;FW.push({t0:Math.max(t,last+.75),x:W*(.08+.84*Math.random()),y:Hh*(.05+top*Math.random()),R:(110+80*Math.random())*S,
      col:P.PAL.newyear[Math.floor(Math.random()*5)],seed:Math.floor(Math.random()*999)});}
    FW=FW.filter(function(f){return t-f.t0<2.4;});
    FW.forEach(function(f){var p=(t-f.t0)/2.2;if(p<0||p>1)return;var r=f.R*(1-Math.pow(1-Math.min(1,p*1.6),3));
      c.save();c.globalAlpha=p<.1?p/.1:Math.max(0,1-Math.pow((p-.1)/.9,1.6));c.translate(0,p*p*26*S);P.firework(c,f.x,f.y,r,f.col,22,f.seed);c.restore();});}
  function petals(c,t,n){var W=bg.W,Hh=bg.H,S=bg.S,r=P.R(17);for(var i=0;i<n;i++){var x0=r()*W,y0=r()*Hh,sp=(22+r()*26)*S,ph=r()*6.28,col=P.PAL.easter[i%6],sz=(6+r()*6)*S;
      var y=(y0+t*sp)%(Hh+40)-20,x=x0+Math.sin(t*.7+ph)*40*S;c.save();c.translate(x,y);c.rotate(t*(.6+r())+ph);c.globalAlpha=.85;c.beginPath();c.ellipse(0,0,sz,sz*.55,0,0,6.2832);c.fillStyle=col;c.fill();c.restore();}}
  function bats(c,t,n){var W=bg.W,Hh=bg.H,S=bg.S,r=P.R(23);for(var i=0;i<n;i++){var v=(55+r()*55)*S,off=r()*(W+400),dir=i%2?-1:1,base=Hh*(.06+r()*(SCENE?.4:.9)),s=(34+r()*24)*S;
      var x=((t*v+off)%(W+400))-200;if(dir<0)x=W-x;var y=base+28*S*Math.sin(t*1.6+i*2.1);P.bat(c,x,y,s,Math.abs(Math.sin(t*9+i*1.3)));}}
  function twinkle(c,t){if(!bg.b)return;c.save();c.globalCompositeOperation='lighter';
    bg.b.forEach(function(b,i){var a=Math.pow(.5+.5*Math.sin(t*2.2+i*1.7),3)*.55;if(a<.02)return;var R=34*bg.S,g=c.createRadialGradient(b[0],b[1],0,b[0],b[1],R);
      g.addColorStop(0,b[2]);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a;c.fillStyle=g;c.fillRect(b[0]-R,b[1]-R,R*2,R*2);});c.restore();}
  function draw(t,lite){var c=bg.ctx,W=bg.W,Hh=bg.H,A=bg.A,k=lite?.5:1;c.clearRect(0,0,W,Hh);if(bg.st)c.drawImage(bg.st,0,0);
    if(cur==='xmas'){if(SCENE)twinkle(c,t);P.snow(c,W,Hh,t,Math.round((SCENE?110:60)*A*k));}
    else if(cur==='newyear'){if(SCENE)fireworks(c,t);P.confetti(c,W,Hh,t,Math.round((SCENE?60:40)*A*k),P.PAL.newyear,5);}
    else if(cur==='carnival')P.confetti(c,W,Hh,t,Math.round((SCENE?110:60)*A*k),P.PAL.carnival,7);
    else if(cur==='easter')petals(c,t,Math.round((SCENE?28:16)*A*k));
    else if(cur==='halloween'){bats(c,t,SCENE?7:4);if(SCENE){var bob=150+16*Math.sin(t*1.1);P.spider(c,150*bg.S,bob*bg.S,30*bg.S,bob*bg.S);}}}
  function isLite(){var s=document.getElementById('stage');return !!(s&&s.classList.contains('lite'));}
  function bgSetup(){var stage=document.getElementById('stage');if(!stage)return;
    var W=stage.offsetWidth||(FMT==='9x16'?1080:1920),Hh=stage.offsetHeight||(FMT==='9x16'?1920:1080),ref=SCENE?stage.querySelector('.pg'):stage.querySelector('.grain');
    var cv=document.createElement('canvas');cv.id='sfh-bg';cv.width=W;cv.height=Hh;cv.style.width=W+'px';cv.style.height=Hh+'px';while(ref&&ref.parentNode!==stage)ref=ref.parentNode;stage.insertBefore(cv,ref||null);
    bg={cv:cv,ctx:cv.getContext('2d'),W:W,H:Hh,S:Math.min(W,Hh)/1080,A:W*Hh/(1920*1080)};bg.st=staticLayer();bg.b=cur==='xmas'&&SCENE?bulbs(W,bg.S):null;
    var last=0;function fr(now){raf=requestAnimationFrame(fr);var lite=isLite();if(now-last<(lite?50:33))return;last=now;var a=performance.now();draw((now-born)/1000,lite);ms=ms*.95+(performance.now()-a)*.05;}raf=requestAnimationFrame(fr);}

  // ---------- auf- und abbauen
  function scan(root){if(!cur)return;
    if(root.tagName==='IMG')hat(root);else if(root.querySelectorAll)[].forEach.call(root.querySelectorAll('img'),hat);
    if(root.classList&&(root.classList.contains('kc-cam')||root.classList.contains('kc-chat')))cap(root);
    if(root.querySelectorAll)[].forEach.call(root.querySelectorAll('.kc-cam,.kc-chat'),cap);}
  function teardown(){cancelAnimationFrame(raf);raf=0;if(obs){obs.disconnect();obs=null;}FW=[];
    [].forEach.call(document.querySelectorAll('canvas.sfh,canvas.sfh-cap,canvas#sfh-bg'),function(e){if(e.parentNode)e.parentNode.removeChild(e);});
    [].forEach.call(document.querySelectorAll('img'),function(i){i.__sfh=null;});[].forEach.call(document.querySelectorAll('.kc-cam,.kc-chat'),function(e){e.__sfc=null;});bg=null;}
  function setup(){css();scan(document.body);
    if(SCENE||PAGE==='chatting'||(PAGE==='ingame'&&FMT==='9x16'))bgSetup();
    obs=new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.tagName!=='CANVAS')scan(n);});});});
    obs.observe(document.body,{childList:true,subtree:true});}
  function apply(v){var L=resolve(v);if(L===cur)return;teardown();cur=L;H.set(L);if(L)setup();}
  window.SF5_HOLIDAY={apply:apply,look:function(){return cur;},ms:function(){return ms;}};
  window.addEventListener('onWidgetLoad',function(o){var fd=((o||{}).detail||{}).fieldData||{};apply(PARAM||fd.holiday);});
  function boot(){if(cur===null)apply(PARAM);}
  if(PARAM)boot();else setTimeout(boot,1500);
})();
