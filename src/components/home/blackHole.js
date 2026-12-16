import { createLiquid } from './liquid.js';

// The detail view hides the home page without unmounting it. Keep all
// rendering state local, and stop the clock when the cover is offscreen.
export function mountBlackHole(cover, canvas, intro, logo, motion, base, onPauseChange) {
  const ctx = canvas.getContext('2d', {alpha:false});
  if (!ctx) return;
  const events = new AbortController();
  const {signal} = events;
  const paintLogo = createLiquid(logo, signal);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI, sqrt, min, max} = Math;
  const tau = PI * 2;
  let width, height, pixelRatio, horizon, radius, bandY, starField;
  let gasPattern, rimFlow;
  let paused = reduced.matches;
  let coverVisible = false;
  let time = 0, last = 0, frame;
  let targetX = 0, targetY = 0, driftX = 0, driftY = 0;

  const space = new Image();
  const disk = new Image();
  const band = new Image();
  const gas = new Image();
  space.src = base + '/deep-field.jpg';
  disk.src = base + '/horizon.jpg';
  band.src = base + '/band.jpg';
  gas.src = base + '/gas.jpg';

  // A repeatable sky prevents stars from popping in and out when resized.
  let seed = 4096;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const stars = Array.from({length: 4900}, () => ({
    x: random(), y: random(), depth: random() ** 5, phase: random() * tau
  }));

  function layer(w,h) {
    const buffer = document.createElement('canvas');
    buffer.width = Math.ceil(w * pixelRatio);
    buffer.height = Math.ceil(h * pixelRatio);
    const c = buffer.getContext('2d');
    c.scale(pixelRatio,pixelRatio);
    return c;
  }

  function glow(c, x, y, w, h, color, strength) {
    c.save();
    c.translate(x,y);
    c.scale(w,h);
    const gradient = c.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0, 'rgba(' + color + ',' + strength + ')');
    gradient.addColorStop(.22, 'rgba(' + color + ',' + strength * .46 + ')');
    gradient.addColorStop(.55, 'rgba(' + color + ',' + strength * .13 + ')');
    gradient.addColorStop(1, 'rgba(' + color + ',0)');
    c.fillStyle = gradient;
    c.fillRect(-1,-1,2,2);
    c.restore();
  }

  function star(c,x,y,r,alpha) {
    c.globalAlpha = alpha;
    if (r > 1) {
      glow(c,x,y,r*7,r*7,'130,174,255',.47);
      glow(c,x,y,r*10,r*.48,'215,239,255',.5);
      glow(c,x,y,r*.49,r*11,'215,239,255',.53);
    }
    c.fillStyle = '#f2f6ff';
    c.beginPath();
    c.arc(x,y,r,0,tau);
    c.fill();
    c.globalAlpha = 1;
  }

  function makeStars() {
    const c = layer(width*1.2,height*1.2);
    const count = min(stars.length, Math.round(width*height/350));
    for (let i=0; i<count; i++) {
      const {x,y,depth,phase} = stars[i];
      const d = Math.abs(x-.5);
      star(c,x*1.2*width,y*1.2*height,.24+depth*.64, (.16+phase*.087)*min(1,.6+2*d));
    }
    return c.canvas;
  }

  // Screen-space projection in shadow radii. Store the disk's streamlines once:
  // the far side folds up and around the shadow, the near side crosses in front.
  const samples = 384;
  const extent = 2.5;
  function streamline(front, offset) {
    const y = new Float32Array(samples+1);
    for (let i=0; i<=samples; i++) {
      const x = i/samples * extent;
      const gap = offset*(1+max(0,x-1.5)*.14);
      if (front) {
        y[i] = .019*Math.exp(-x*x/1.49)-gap/1.28;
      } else {
        let lo = -.5, hi = 2;
        // Invert the same deflection field used to shade the accretion disk.
        for (let step=0; step<13; step++) {
          const mid = (lo+hi)/2;
          const bend = 1.76 / (x*x+mid*mid)**1.625;
          if (mid < bend+gap*sqrt(1+4.4*bend*bend)) lo = mid;
          else hi = mid;
        }
        y[i] = -(lo+hi)/2;
      }
    }
    return x => {
      const i = min(samples-.001, Math.abs(x)*samples/extent);
      const j = Math.floor(i);
      return y[j]+(y[j+1]-y[j])*(i-j);
    };
  }

  const streams = Array.from({length: 160}, (_,i) => {
    const front = i%3 === 0;
    const gap = (random()**2 * .36 - .045) * (front ? -.8 : 1);
    return {
      front, arc: streamline(front,gap),
      start: random(), speed: (front ? 1 : -1)*(.28+random()*.44)/(1+Math.abs(gap)*4),
      span: .1+random()**2*.58,
      weight: .001+.014*random()**4,
      phase: random()*tau
    };
  });

  function drawStreams(r, inFront) {
    ctx.lineCap='round';
    for (const {front,arc,start,speed,span,weight,phase} of streams) {
      if (front!==inFront) continue;
      const progress=start+time*speed/(extent*2);
      const x=(progress-Math.floor(progress)-.5)*extent*2;
      if (Math.abs(x)>width*.53/r+span) continue;
      const light=min(1, (extent-Math.abs(x))*1.7);
      const pulse=.6+.4*sin(time*1.52+phase);
      ctx.globalAlpha=light*pulse*(weight>.004 ? .15 : .33);
      const tail=ctx.createLinearGradient(x-span*.5,0,x+span*.5,0);
      tail.addColorStop(0,'#ffa06000');
      tail.addColorStop(.52,'#ffd4a3');
      tail.addColorStop(1,'#ffa06000');
      ctx.strokeStyle=tail;
      ctx.lineWidth=max(.5/r,weight);
      ctx.beginPath();
      for(let j=0; j<=16; j++) {
        const u=x+span*(j/16-.5);
        ctx.lineTo(u,arc(u)+(front ? bandY : 0));
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  }

  // Wrap the same turbulent texture around the inner rim. Polar coordinates
  // are computed once so the frame loop can turn the whole layer in one draw.
  function prepareGas() {
    gasPattern=ctx.createPattern(gas,'repeat-x');
    const buffer=document.createElement('canvas');
    const size=1536;
    buffer.width=buffer.height=size;
    const c=buffer.getContext('2d');
    c.drawImage(gas,0,0,gas.width,gas.height,0,0,size,gas.height);
    const source=c.getImageData(0,0,size,gas.height).data;
    const ring=c.createImageData(size,size);
    const half=size/2;
    for (let j=0; j<size; j++) {
      const y=(j+.5-half)*1.27/half;
      for (let i=0; i<size; i++) {
        const x=(i+.5-half)*1.27/half;
        const d=sqrt(x*x+y*y)-1;
        if (d<=0 || d>=.27) continue;
        const col=Math.floor((Math.atan2(y,x)/tau+.5)*size);
        const row=Math.floor((.075+d*3.23)*gas.height);
        const src=(row*size+col)*4;
        const dst=(j*size+i)*4;
        const fade=min(1,d*50,(.27-d)*14);
        ring.data[dst]=source[src]*fade;
        ring.data[dst+1]=source[src+1]*fade;
        ring.data[dst+2]=source[src+2]*fade;
        ring.data[dst+3]=255;
      }
    }
    c.putImageData(ring,0,0);
    rimFlow=buffer;
  }

  // The foreground gas blocks the rear image, including the photon ring.
  function drawForeground(r) {
    const half=width/(2*r)+.01;
    const bottom=(height-horizon)/r+.01;
    const shade=ctx.createLinearGradient(0,bandY-.12,0,bandY+.01);
    shade.addColorStop(0,'#08060900');
    shade.addColorStop(.35,'#09070a25');
    shade.addColorStop(.72,'#0d090dbd');
    shade.addColorStop(1,'#05050a');
    ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=shade;
    ctx.fillRect(-half,bandY-.12,half*2,bottom-bandY+.12);

    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=.64;
    if (band.naturalWidth) ctx.drawImage(band,-2.5,bandY-.25,5,.875);
    // The fine, hot layer travels faster than the cooler gas below it.
    if (gasPattern) {
      ctx.fillStyle=gasPattern;
      for (const [speed,scale,opacity] of [[.47,.82,.49],[.21,1.48,.22]]) {
        const offset=(time*speed)%4;
        ctx.save();
        ctx.globalAlpha=opacity;
        ctx.translate(offset,bandY+.016-.165*scale);
        ctx.scale(4/gas.width,.75*scale/gas.height);
        ctx.fillRect(-(half+offset)*gas.width/4,0,half*gas.width/2,gas.height);
        ctx.restore();
      }
    }
    ctx.globalAlpha=1;
    glow(ctx,0,bandY+.045,half*2,.34,'214,78,26',.12);
    drawStreams(r,true);
  }

  // Stars seen near the shadow stretch tangentially. Images closer to the
  // photon ring travel faster and form longer, thinner arcs.
  const echoes=stars.slice(-360,-180).map(({x,y,phase,depth}) => {
    const distance=.09+x*x*.84;
    return {
      radius: 1+distance,
      speed: (.06+y*.03)/(distance+.24),
      span: (.002+depth*.009)/(distance+.08),
      opacity: (.1+depth*.58)*min(1,distance*4),
      phase
    };
  });

  function drawLensedStars(r) {
    ctx.strokeStyle='#d3e0ff';
    ctx.lineWidth=.88/r;
    for (const {radius, speed, span, opacity, phase} of echoes) {
      const angle=phase+time*speed;
      ctx.globalAlpha=opacity*(.72+.28*cos(angle*7));
      ctx.beginPath();
      ctx.arc(0,0,radius,angle,angle+span);
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  }

  function drawHorizon() {
    const r=radius;
    ctx.save();
    // Keep the horizon level and centered. Only the light moves with the pointer.
    ctx.translate(width*.5,horizon);
    ctx.scale(r,r);
    // Occlude the star field all the way to the thin, bright photon ring.
    const shadow=ctx.createRadialGradient(0,0,1,0,0,1.62);
    shadow.addColorStop(0,'#010104');
    shadow.addColorStop(.34,'#070408ba');
    shadow.addColorStop(1,'#09071300');
    ctx.fillStyle=shadow;
    ctx.fillRect(-1.63,-1.63,3.26,3.26);

    ctx.globalCompositeOperation='lighter';
    drawLensedStars(r);
    ctx.globalAlpha=.9;
    if (disk.naturalWidth) ctx.drawImage(disk,-2.5,-1.875,5,3.25);
    ctx.globalAlpha=1;
    if (gas.naturalWidth && !gasPattern) prepareGas();
    if (rimFlow) {
      ctx.save();
      ctx.rotate(-time*.41);
      ctx.globalAlpha=.27;
      ctx.drawImage(rimFlow,-1.27,-1.27,2.54,2.54);
      ctx.restore();
    }

    const phase=time*.54+driftX*.26;
    glow(ctx,-1.17,-.23,1.72,1.4,'215,72,26',.09);
    for (let i=0; i<3; i++) {
      const a=phase+i*tau/3;
      if (cos(a)>0) {
        const u=-1.85*sin(a);
        glow(ctx,u,farArc(u),.57,.37,'255,144,66',.24*cos(a));
      }
    }
    drawStreams(r,false);
    drawForeground(r);
    for (let i=0; i<3; i++) {
      const a=phase+i*tau/3+1.16;
      if (cos(a)>0) {
        const x=1.89*sin(a);
        glow(ctx,x,bandY,.91,.14,'255,132,58',.3*cos(a));
        glow(ctx,x,bandY+.015,.58,.048,'255,202,148',.47*cos(a));
      }
    }
    ctx.restore();
  }

  const farArc = streamline(false, 0);

  function draw() {
    if (!width || !height || !starField) return;
    const w=width, h=height;
    ctx.fillStyle='#05060b';
    ctx.fillRect(0,0,w,h);
    if (space.naturalWidth) {
      const dx=.012*sin(time*.078)+driftX*.007;
      const dy=.01*cos(time*.083)+driftY*.007;
      const sw = max(w, h * 1.6) * 1.06;
      const sh = sw / 1.6;
      ctx.globalAlpha=.83;
      ctx.drawImage(space,(w-sw)*.5+dx*w,(h-sh)*.5+dy*h,sw,sh);
      ctx.globalAlpha=1;
    }
    ctx.save();
    ctx.translate(w*(.5+.012*driftX),h*(.5+.01*driftY));
    ctx.rotate(.066*sin(time*.042));
    ctx.drawImage(starField,-w*.6,-h*.6,w*1.2,h*1.2);
    ctx.restore();
    const n = min(170, Math.round(w*h/5700));
    for (let i=0; i<n; i++) {
      const {x,y,depth,phase} = stars[stars.length-i-1];
      const strength=.62+.34*sin(phase+time*(.32+depth*.74));
      star(ctx,x*w+driftX*14+sin(time*.04+phase)*11,y*h+driftY*11+cos(time*.04+phase)*8,
        .53+depth*.83, strength);
    }
    drawHorizon();
    paintLogo(time,driftX,driftY);
  }

  // Anchor jumps can reveal the hero before the offscreen animation resumes.
  // Track the scroll position independently of the throttled drawing loop.
  let coverTop = 0;
  function syncParallax() {
    if (!height) return;
    const offset = reduced.matches ? 0 : min(height, max(0, window.scrollY - coverTop)) * .07;
    canvas.style.translate = offset ? '0 ' + offset + 'px' : '';
  }

  function resize() {
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    if (!width || !height) return;
    pixelRatio=min(devicePixelRatio,2,sqrt(3100000/(width*height)));
    canvas.width=Math.round(width*pixelRatio);
    canvas.height=Math.round(height*pixelRatio);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    const lw=Math.round(logo.clientWidth*min(2,devicePixelRatio));
    const lh=Math.round(logo.clientHeight*min(2,devicePixelRatio));
    if (lw !== logo.width || lh !== logo.height) {
      logo.width=lw;
      logo.height=lh;
    }
    // On portrait screens bring more of the circle into view. The top
    // corners of the logo must fit inside the ring at every aspect ratio.
    const bounds=intro.getBoundingClientRect();
    const coverY=cover.getBoundingClientRect().top;
    coverTop=coverY+window.scrollY;
    syncParallax();
    const top=bounds.top-coverY;
    const wide=min(1,max(0,(width/height-.44)/1.02));
    horizon=height*(.50+.235*wide);
    radius=max(height*(.308+.292*wide),
      Math.hypot(logo.clientWidth/2,horizon-top)+height*(.035+.018*wide));
    // Keep the foreground light below the project button even in landscape.
    const bandCenter=max(height*(.736+.086*wide),top+bounds.height+34+radius*.10);
    bandY=(bandCenter-horizon)/radius;
    starField=makeStars();
    draw();
  }

  function tick(now) {
    if (!width || !height) return;
    frame=requestAnimationFrame(tick);
    if (now-last<30) return;
    const delta=min((now-last)/1000,.1);
    last=now;
    time+=delta;
    const ease=1-Math.exp(-delta*2.6);
    driftX+=(targetX-driftX)*ease;
    driftY+=(targetY-driftY)*ease;
    draw();
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    onPauseChange(paused);
    motion.dataset.paused = String(paused);
    if (!paused && coverVisible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  for (const image of [space, disk, band, gas]) {
    if (!image.complete) image.addEventListener('load', draw, {once:true, signal});
  }
  window.addEventListener('scroll', syncParallax, {passive:true, signal});
  reduced.addEventListener('change', syncParallax, {signal});
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(intro);
  const visibility = new IntersectionObserver(([entry]) => {
    coverVisible = entry.isIntersecting;
    syncMotion();
  });
  visibility.observe(cover);
  cover.addEventListener('pointermove', event => {
    const rect = cover.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
    targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
  }, {signal});
  cover.addEventListener('pointerleave', () => { targetX = targetY = 0; }, {signal});
  motion.hidden = false;
  motion.addEventListener('click', () => { paused = !paused; syncMotion(); }, {signal});
  reduced.addEventListener('change', () => { paused = reduced.matches; syncMotion(); }, {signal});
  document.addEventListener('visibilitychange', syncMotion, {signal});
  syncMotion();

  return () => {
    events.abort();
    observer.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
  };
}
