(function(){
 var cv=document.getElementById("stars"),cx=cv.getContext("2d"),W=0,H=0,S=[],col="255,255,255",dpr=Math.min(window.devicePixelRatio||1,2);
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 function rgb(){var m=getComputedStyle(document.documentElement).getPropertyValue("--tx").trim(),h=m.replace("#","");if(h.length===6)col=parseInt(h.substr(0,2),16)+","+parseInt(h.substr(2,2),16)+","+parseInt(h.substr(4,2),16)}
 function mk(top){return{x:Math.random()*W,y:top?-Math.random()*40:Math.random()*H,v:.6+Math.random()*2.2,l:8+Math.random()*26,r:.4+Math.random()*1.1,a:.25+Math.random()*.6}}
 function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(Math.min(90,W*H/9000));S=[];for(var i=0;i<n;i++)S.push(mk(false));rgb()}
 var f=0;
 function tick(){cx.clearRect(0,0,W,H);if(++f%120===0)rgb();
  for(var i=0;i<S.length;i++){var s=S[i];s.y+=s.v;if(s.y-s.l>H){S[i]=mk(true);continue}
   var g=cx.createLinearGradient(s.x,s.y-s.l,s.x,s.y);g.addColorStop(0,"rgba("+col+",0)");g.addColorStop(1,"rgba("+col+","+s.a+")");
   cx.strokeStyle=g;cx.lineWidth=s.r;cx.beginPath();cx.moveTo(s.x,s.y-s.l);cx.lineTo(s.x,s.y);cx.stroke();
   cx.fillStyle="rgba("+col+","+Math.min(1,s.a+.2)+")";cx.beginPath();cx.arc(s.x,s.y,s.r+.3,0,6.283);cx.fill()}
  requestAnimationFrame(tick)}
 size();addEventListener("resize",size);requestAnimationFrame(tick);
})();
