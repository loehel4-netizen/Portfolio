/* rings-interactive (optimized) */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tries=0;
  function boot(){
    var box=document.querySelector('.hero-rings');
    if(!box){ if(tries++<900) requestAnimationFrame(boot); return; }
    init(box);
  }
  function init(box){
    var NS='http://www.w3.org/2000/svg',S=1000,C=500,N=72,K=6,TAU=Math.PI*2;
    var svg=document.createElementNS(NS,'svg');
    svg.setAttribute('viewBox','0 0 1000 1000');
    svg.setAttribute('aria-hidden','true');
    svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none';
    /* sin(m*th+phi) = sin(m*th)cos(phi)+cos(m*th)sin(phi): tables built once, 6 trig calls per ring per frame */
    var cosT=new Float32Array(N),sinT=new Float32Array(N),SH=[],CH=[],HARM=[2,3,5],COEF=[.07,.05,.03],OMG=[.0004,-.00052,.00028],i,j,k;
    for(j=0;j<3;j++){SH.push(new Float32Array(N));CH.push(new Float32Array(N));}
    for(i=0;i<N;i++){
      var th=i/N*TAU;cosT[i]=Math.cos(th);sinT[i]=Math.sin(th);
      for(j=0;j<3;j++){SH[j][i]=Math.sin(HARM[j]*th);CH[j][i]=Math.cos(HARM[j]*th);}
    }
    var PV=new Uint8Array(N),NX=new Uint8Array(N),N2=new Uint8Array(N);
    for(i=0;i<N;i++){PV[i]=(i+N-1)%N;NX[i]=(i+1)%N;N2[i]=(i+2)%N;}
    var X=new Float32Array(N),Y=new Float32Array(N);
    var rings=[];
    for(k=0;k<K;k++){
      var p=document.createElementNS(NS,'path');
      p.setAttribute('fill','none');
      p.setAttribute('stroke','currentColor');
      p.setAttribute('stroke-width','1.4');
      p.setAttribute('stroke-linejoin','round');
      p.setAttribute('vector-effect','non-scaling-stroke');
      svg.appendChild(p);
      rings.push({
        path:p,k:k,rest:false,
        bx:new Float32Array(N),by:new Float32Array(N),
        dx:new Float32Array(N),dy:new Float32Array(N),
        vx:new Float32Array(N),vy:new Float32Array(N),
        stiff:0.03+k*0.006,damp:0.9-k*0.008,react:1-k*0.07,
        ph:[k*0.35+0.4,k*0.5+1.7,k*0.3+3.1]
      });
    }
    Array.prototype.forEach.call(box.children,function(el){el.style.display='none'});
    box.appendChild(svg);

    var ptr={cx:-9999,cy:-9999,down:false,active:false};
    function local(){
      var r=box.getBoundingClientRect();
      return {x:(ptr.cx-r.left)/r.width*S,y:(ptr.cy-r.top)/r.height*S};
    }
    function shape(t){
      for(var q=0;q<K;q++){
        var g=rings[q],amp=1-q*0.17,
            base=440*(1-0.16*q)*(1+0.015*Math.sin(t*0.0012+q*0.4)),
            a0=amp*COEF[0],a1=amp*COEF[1],a2=amp*COEF[2],
            f0=g.ph[0]+OMG[0]*t,f1=g.ph[1]+OMG[1]*t,f2=g.ph[2]+OMG[2]*t,
            c0=Math.cos(f0),s0=Math.sin(f0),c1=Math.cos(f1),s1=Math.sin(f1),c2=Math.cos(f2),s2=Math.sin(f2),
            bx=g.bx,by=g.by,h0=SH[0],k0=CH[0],h1=SH[1],k1=CH[1],h2=SH[2],k2=CH[2];
        for(var n=0;n<N;n++){
          var m=1+a0*(h0[n]*c0+k0[n]*s0)+a1*(h1[n]*c1+k1[n]*s1)+a2*(h2[n]*c2+k2[n]*s2),
              r=base*m;
          bx[n]=C+cosT[n]*r;
          by[n]=C+sinT[n]*r;
        }
      }
    }
    function rd(v){return Math.round(v*10)/10}
    function draw(g){
      var bx=g.bx,by=g.by,dx=g.dx,dy=g.dy,n;
      for(n=0;n<N;n++){X[n]=bx[n]+dx[n];Y[n]=by[n]+dy[n];}
      var d='M'+rd(X[0])+' '+rd(Y[0]);
      for(n=0;n<N;n++){
        var a=PV[n],b=NX[n],c=N2[n];
        d+='C'+rd(X[n]+(X[b]-X[a])/6)+' '+rd(Y[n]+(Y[b]-Y[a])/6)+' '
              +rd(X[b]-(X[c]-X[n])/6)+' '+rd(Y[b]-(Y[c]-Y[n])/6)+' '
              +rd(X[b])+' '+rd(Y[b]);
      }
      g.path.setAttribute('d',d+'Z');
    }
    if(reduce){ shape(0); rings.forEach(draw); return; }

    var vis=true,raf=0,last=0;
    function frame(t){
      raf=0;
      if(!vis)return;
      var dt=Math.min(2,Math.max(0.3,(t-last)/16.67)); last=t;
      var lx=0,ly=0,R=ptr.down?340:230,R2=R*R,useP=false;
      if(ptr.active){
        var L=local();lx=L.x;ly=L.y;
        var cdx=lx-C,cdy=ly-C,lim=520+R;
        useP=cdx*cdx+cdy*cdy<lim*lim;
      }
      shape(t);
      for(var q=0;q<K;q++){
        var g=rings[q];
        if(g.rest&&!useP){draw(g);continue;}
        var damp=Math.pow(g.damp,dt),dx=g.dx,dy=g.dy,vx=g.vx,vy=g.vy,bx=g.bx,by=g.by,st=g.stiff,rc=g.react,en=0;
        for(var n=0;n<N;n++){
          var ax=-st*dx[n],ay=-st*dy[n];
          if(useP){
            var ddx=bx[n]+dx[n]-lx,ddy=by[n]+dy[n]-ly,d2=ddx*ddx+ddy*ddy;
            if(d2<R2){
              var dist=Math.sqrt(d2),f=1-dist/R; f*=f;
              if(ptr.down){
                ax-=ddx*f*0.09*rc;
                ay-=ddy*f*0.09*rc;
              }else if(dist>1){
                ax+=ddx/dist*f*3.2*rc;
                ay+=ddy/dist*f*3.2*rc;
              }
            }
          }
          var a=PV[n],b=NX[n];
          ax+=(0.5*(dx[a]+dx[b])-dx[n])*0.25;
          ay+=(0.5*(dy[a]+dy[b])-dy[n])*0.25;
          vx[n]=(vx[n]+ax*dt)*damp;
          vy[n]=(vy[n]+ay*dt)*damp;
          dx[n]+=vx[n]*dt;
          dy[n]+=vy[n]*dt;
          en+=vx[n]*vx[n]+vy[n]*vy[n]+dx[n]*dx[n]+dy[n]*dy[n];
        }
        if(!useP&&en<0.02){g.rest=true;dx.fill(0);dy.fill(0);vx.fill(0);vy.fill(0);}
        else g.rest=false;
        draw(g);
      }
      raf=requestAnimationFrame(frame);
    }
    function start(){ if(!raf){ last=performance.now(); raf=requestAnimationFrame(frame); } }
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        vis=es[es.length-1].isIntersecting;
        if(vis)start();
      },{rootMargin:'60px'}).observe(box);
    }
    start();

    window.addEventListener('pointermove',function(e){
      ptr.cx=e.clientX;ptr.cy=e.clientY;
      ptr.active=(e.pointerType==='mouse')||ptr.down;
    },{passive:true});
    window.addEventListener('pointerdown',function(e){
      if(e.target.closest&&e.target.closest('a,button,input,textarea,nav,.menu-button'))return;
      ptr.cx=e.clientX;ptr.cy=e.clientY;
      var L=local();
      if(Math.hypot(L.x-C,L.y-C)<520){
        ptr.down=true;ptr.active=true;
        document.body.style.userSelect='none';
      }
    },{passive:true});
    function release(e){
      if(!ptr.down&&e.type!=='pointercancel')return;
      ptr.down=false;
      if(e.pointerType!=='mouse')ptr.active=false;
      document.body.style.userSelect='';
    }
    window.addEventListener('pointerup',release,{passive:true});
    window.addEventListener('pointercancel',release,{passive:true});
    document.documentElement.addEventListener('pointerleave',function(){
      if(!ptr.down)ptr.active=false;
    },{passive:true});
  }
  boot();
})();
