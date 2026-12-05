var P=",";
var cur="all",list=document.getElementById("list"),chips=document.getElementById("chips"),q=document.getElementById("q");
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var nc=0,ns=0;
DATA.forEach(function(c){nc+=c.cmds.length;c.cmds.forEach(function(m){ns+=m.x.length})});
document.getElementById("nc").textContent=nc;document.getElementById("nk").textContent=DATA.length;
function chip(id,name){var b=el("button","chip",name);b.type="button";b.dataset.id=id;if(id===cur)b.classList.add("on");b.onclick=function(){cur=id;[].forEach.call(chips.children,function(x){x.classList.toggle("on",x.dataset.id===cur)});render();window.scrollTo(0,0)};chips.appendChild(b)}
chip("all","All");DATA.forEach(function(c){chip(c.id,c.name)});
function card(m){
 var d=el("details");d._k=(m.n+" "+m.a.join(" ")+" "+m.d+" "+m.x.map(function(s){return s[0]+" "+s[1].join(" ")+" "+s[2]}).join(" ")).toLowerCase();
 var s=el("summary");var n=el("span","nm",P+m.n);s.appendChild(n);
 if(m.a.length)s.appendChild(el("span","al",m.a.join(" · ")));
 if(m.d)s.appendChild(el("div","ds",m.d));
 d.appendChild(s);var b=el("div","bd");
 if(m.s){b.appendChild(el("div","lb","Syntax"));b.appendChild(el("pre",null,P+m.s))}
 if(m.e){b.appendChild(el("div","lb","Example"));b.appendChild(el("pre",null,P+m.e))}
 if(m.p.length){b.appendChild(el("div","lb","Permissions"));var w=el("div");m.p.forEach(function(p){w.appendChild(el("span","perm",p))});b.appendChild(w)}
 if(m.x.length){b.appendChild(el("div","lb","Subcommands ("+m.x.length+")"));m.x.forEach(function(x){var r=el("div","sub");r.appendChild(el("code",null,P+m.n+" "+x[0]));if(x[2])r.appendChild(el("span",null,x[2]));b.appendChild(r)})}
 if(!m.s&&!m.e&&!m.p.length&&!m.x.length){b.appendChild(el("div","ds","Usage: "+P+m.n))}
 d.appendChild(b);return d}
var built=DATA.map(function(c){var sec=el("section");sec.id=c.id;var h=el("h2");h.appendChild(el("span",null,c.name));h.appendChild(el("span",null,String(c.cmds.length)));sec.appendChild(h);var cards=c.cmds.map(function(m){var d=card(m);sec.appendChild(d);return d});return{id:c.id,sec:sec,cards:cards}});
built.forEach(function(b){list.appendChild(b.sec)});
function render(){var t=q.value.trim().toLowerCase().replace(/^,/,""),shown=0;
 built.forEach(function(b){var any=0;b.cards.forEach(function(d){var ok=(cur==="all"||cur===b.id)&&(!t||d._k.indexOf(t)>-1);d.hidden=!ok;if(ok){any++;shown++}});b.sec.hidden=!any});
 document.getElementById("empty").style.display=shown?"none":"block"}
q.addEventListener("input",render);
