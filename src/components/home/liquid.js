// A strip of studio lights, reflected in a gently deforming metal surface.
// The palette closes on itself so highlights can travel across it continuously.
function reflectionStrip() {
  const strip = document.createElement('canvas');
  strip.width = 2048;
  strip.height = 1;
  const context = strip.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, strip.width, 0);
  const stops = [
    [0, '#f8fbff'], [.12, '#c6d7e9'], [.22, '#91accc'],
    [.285, '#f3fdff'], [.305, '#ffffff'], [.35, '#a3b8d7'],
    [.415, '#657fa3'], [.434, '#607795'], [.465, '#c1cdea'],
    [.5, '#ffffff'], [.63, '#f3f5fc'], [.735, '#ffdbca'],
    [.775, '#ef9f90'], [.805, '#fffaf0'], [.833, '#ffffff'],
    [.88, '#9fafcd'], [.93, '#c4dcf1'], [1, '#f8fbff']
  ];
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  context.fillStyle = gradient;
  context.fillRect(0, 0, strip.width, 1);
  return new Uint32Array(context.getImageData(0, 0, strip.width, 1).data.buffer);
}

// Smooth the alpha silhouette before measuring its slope. This keeps curved
// edges continuous as the reflection moves across the original SVG outline.
function surface(ctx, logo, w, h) {
  ctx.drawImage(logo, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  const pixels = new Uint32Array(image.data.buffer);
  const active = [];
  const bend = new Float32Array(w*h);
  const field = new Float32Array(w*h);
  const temp = new Float32Array(w*h);
  for (let i=0; i<field.length; i++) {
    field[i] = image.data[i*4+3] / 255;
    if (field[i]) active.push(i);
  }
  const radius = Math.max(2, Math.round(h*.022));
  const span = radius*2+1;
  // Three box filters approximate a Gaussian. Zero outside the SVG is
  // intentional: the straight vertical and horizontal ends need a rim too.
  for (let pass=0; pass<3; pass++) {
    for (let y=0; y<h; y++) {
      const row=y*w;
      let sum=0;
      for (let x=-radius; x<w; x++) {
        if (x+radius<w) sum+=field[row+x+radius];
        if (x>radius) sum-=field[row+x-radius-1];
        if (x>=0) temp[row+x]=sum/span;
      }
    }
    for (let x=0; x<w; x++) {
      let sum=0;
      for (let y=-radius; y<h; y++) {
        if (y+radius<h) sum+=temp[(y+radius)*w+x];
        if (y>radius) sum-=temp[(y-radius-1)*w+x];
        if (y>=0) field[y*w+x]=sum/span;
      }
    }
  }
  for (const i of active) {
    const x=i%w;
    const dx=(x===0 ? field[i]-field[i+1] : x===w-1 ? field[i-1]-field[i] : (field[i-1]-field[i+1])*.5);
    const dy=(i<w ? field[i]-field[i+w] : i>=w*(h-1) ? field[i-w]-field[i] : (field[i-w]-field[i+w])*.5);
    bend[i] = (.22*dx+.38*dy)*radius;
  }
  return {image, pixels, bend, active: new Uint32Array(active)};
}

export function createLiquid(canvas, signal) {
  const logo = canvas.parentElement.querySelector('img');
  const output = canvas.getContext('2d');
  const buffer = document.createElement('canvas');
  const ctx = buffer.getContext('2d', {willReadFrequently: true});
  const light = reflectionStrip();
  const {sin} = Math;
  let data, width, height, last = -1, args = [0, 0, 0];

  function render(time, pointerX = 0, pointerY = 0) {
    args = [time, pointerX, pointerY];
    if (!output || !logo.naturalWidth || !canvas.width || !canvas.height) return;
    if (width !== canvas.width || height !== canvas.height) {
      width = canvas.width;
      height = canvas.height;
      buffer.width = Math.min(width, 900);
      buffer.height = Math.round(height * buffer.width / width);
      data = surface(ctx, logo, buffer.width, buffer.height);
    } else if (time - last < .031 && time >= last) return;
    last = time;
    const {width: w, height: h} = buffer;
    const {image, pixels, bend, active} = data;
    const t = time * .27;
    const tilt = .25 + .11 * sin(t * .47) + pointerX * .06;
    const drift = .22 * sin(t * .69) + .1 * pointerX + .12 * pointerY;
    for (let k = 0; k < active.length; k++) {
      const i = active[k];
      const row = (i / w) | 0;
      const x = (i - row * w - w * .5) / h;
      const y = row / h - .5;
      const wave = sin(2.4 * x - 2.4 * y + t);
      const fold = sin(5.4 * x + 3.2 * y + 1.4 * wave - t * .81);
      const angle = .52 + tilt * x + .56 * y + .24 * wave + .094 * fold
        + .037 * sin(6.7 * y - 4 * x + 2 * fold + t * .53);
      pixels[i] = light[Math.floor((angle + drift + bend[i]) * light.length) & (light.length - 1)];
    }
    ctx.putImageData(image, 0, 0);
    output.clearRect(0, 0, width, height);
    output.drawImage(buffer, 0, 0, width, height);
  }
  if (!logo.complete) logo.addEventListener('load', () => render(...args), {once:true, signal});
  return render;
}
