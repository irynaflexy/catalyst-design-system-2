/* Bloom (owner, Dec 15): the home hero background, replacing the liquid metal. A blurred, grainy glow built from the petals of
   the IFS mark, right of the copy; the petals drift slowly, a bright band slides along each one and the pointer lights them a
   little. Follows the site theme (html[data-theme="light"]) as it changes; reduced motion draws it still. Styles in landing.css
   (.petal-bg). Usage: <div class="petal-bg" aria-hidden="true"></div> inside a positioned element. */
(function () {
  const D = "M64.677 37.3358C66.977 33.3358 72.177 31.6358 76.177 34.1358L185.277 102.936C186.277 103.536 186.677 104.836 186.077 105.936C185.477 107.036 184.177 107.336 183.077 106.736L67.877 48.8358C63.677 46.7358 62.377 41.4358 64.677 37.3358M135.577 118.836C135.177 117.436 133.777 116.736 132.377 117.036L23.477 139.036C17.977 140.136 14.877 146.136 16.377 151.636C17.877 157.136 23.677 160.536 28.977 158.736L133.877 122.136C135.177 121.636 135.977 120.236 135.577 118.836M27.977 118.036L168.977 109.936C170.477 109.836 171.577 108.736 171.577 107.336C171.577 105.836 170.377 104.736 168.977 104.736L27.977 97.6358C22.377 97.3358 17.777 102.236 17.777 107.836C17.777 113.436 22.277 118.336 27.977 118.036ZM196.777 110.936C197.377 111.836 198.577 112.136 199.477 111.636C200.377 111.036 200.677 109.836 200.177 108.936L151.877 19.5358C149.977 16.0358 145.177 14.9358 141.777 17.1358C138.377 19.3358 136.977 23.9358 139.377 27.2358L196.777 110.936ZM42.677 79.9358L147.577 99.6358C148.877 99.8358 150.077 99.2358 150.477 97.9358C150.777 96.6358 150.077 95.5358 148.777 95.0358L47.977 60.0358C42.577 58.1358 36.877 61.8358 35.477 67.3358C33.977 72.8358 37.077 78.8358 42.677 79.9358M102.077 31.2358L173.077 91.1358C173.877 91.8358 175.177 91.8358 175.877 91.0358C176.677 90.2358 176.577 89.0358 175.777 88.2358L112.777 20.0358C109.877 16.9358 104.777 17.1358 101.877 20.2358C98.877 23.3358 98.777 28.5358 102.077 31.2358M198.677 98.7358C198.977 99.6358 199.877 100.136 200.777 99.8358C201.677 99.5358 202.077 98.6358 201.877 97.7358L186.677 30.7358C185.877 27.3358 182.177 25.5358 178.877 26.5358C175.577 27.5358 173.477 31.1358 174.677 34.3358L198.677 98.7358ZM238.777 108.536L226.277 126.036C225.777 126.736 225.777 127.436 226.277 128.036C226.877 128.636 227.677 128.536 228.277 128.036L245.877 115.436C248.077 113.836 247.777 110.336 245.777 108.436C243.877 106.536 240.377 106.236 238.777 108.536M241.777 126.036L206.277 148.536C205.577 148.936 205.277 149.736 205.677 150.436C206.077 151.136 206.877 151.336 207.577 151.036L246.377 134.936C248.877 133.836 249.777 130.636 248.477 128.236C247.277 125.736 244.077 124.536 241.777 126.036M217.177 104.136C217.977 104.336 218.577 103.836 218.877 103.136L230.477 71.7358C231.477 69.1358 229.477 66.4358 226.777 65.7358C224.077 65.0358 221.077 66.3358 220.677 69.1358L216.077 102.436C216.077 103.236 216.477 103.936 217.177 104.136ZM208.577 123.936C209.377 123.936 209.977 123.336 209.977 122.536L212.977 49.7358C213.077 47.0358 210.677 44.8358 207.877 44.8358C205.177 44.8358 202.777 46.9358 202.877 49.6358L207.077 122.536C207.177 123.336 207.777 123.936 208.577 123.936M210.377 138.436C211.077 138.836 211.877 138.536 212.277 137.836L240.477 93.1358C241.977 90.8358 240.877 87.7358 238.477 86.4358C236.077 85.1358 232.977 85.6358 231.777 88.2358L209.677 136.536C209.477 137.236 209.777 138.036 210.377 138.436ZM236.277 171.636L214.477 169.436C213.677 169.336 212.977 169.736 212.777 170.436C212.577 171.236 213.077 171.836 213.777 172.236L233.677 181.436C236.177 182.636 239.077 180.536 239.777 177.836C240.477 175.136 238.977 171.936 236.277 171.636M229.877 185.736L179.277 162.236C178.577 161.936 177.777 162.136 177.377 162.836C176.977 163.536 177.277 164.336 177.877 164.736L224.477 195.336C226.977 196.936 230.377 195.836 231.877 193.236C233.477 190.536 232.677 187.036 229.877 185.736ZM166.177 157.436C165.677 156.736 164.777 156.536 164.177 156.936C163.477 157.336 163.277 158.236 163.677 158.936L196.877 221.536C198.477 224.536 202.477 225.236 205.277 223.536C208.177 221.736 209.277 217.836 207.277 215.136L166.177 157.436ZM159.077 116.536C158.377 115.336 156.777 114.936 155.477 115.636L34.977 178.436C29.977 181.036 28.477 187.636 31.377 192.436C34.277 197.336 40.677 199.136 45.377 196.036H45.477L158.077 120.136C159.377 119.236 159.777 117.736 159.077 116.536M242.777 142.636L223.177 150.136C222.477 150.436 221.977 151.036 222.077 151.836C222.277 152.636 222.977 152.936 223.777 152.936L244.777 151.236C247.177 151.036 248.577 148.336 248.077 145.936C247.477 143.536 245.077 141.736 242.777 142.636M240.377 156.336L194.077 159.736C193.277 159.836 192.677 160.336 192.677 161.136C192.677 161.936 193.277 162.536 194.077 162.536L240.277 166.336C242.977 166.536 245.277 164.136 245.277 161.336C245.277 158.636 243.077 156.136 240.377 156.336M220.477 200.136L188.877 177.036C188.277 176.536 187.377 176.536 186.877 177.136C186.377 177.736 186.477 178.536 186.977 179.136L212.277 208.936C214.377 211.436 218.577 211.036 220.777 208.636C222.977 206.236 223.177 202.136 220.477 200.136M136.777 142.436C135.977 141.636 134.677 141.736 133.877 142.436L58.477 210.536C54.877 213.836 55.177 219.736 58.677 223.136C62.177 226.536 68.077 226.636 71.277 222.936L136.777 145.336C137.477 144.536 137.577 143.236 136.777 142.436M153.377 131.636C152.377 131.136 151.177 131.536 150.577 132.436L89.277 230.336C86.677 234.536 88.477 240.036 92.777 242.436C97.077 244.836 102.777 243.336 104.877 238.936L154.177 134.436C154.677 133.336 154.377 132.136 153.377 131.636M157.177 147.036C157.077 146.136 156.377 145.436 155.477 145.536C154.577 145.536 153.977 146.336 153.977 147.236L153.777 239.336C153.777 243.136 157.177 245.936 160.877 245.736C164.577 245.536 167.677 242.336 167.277 238.636L157.177 147.036ZM167.077 175.536C166.777 174.736 165.977 174.336 165.177 174.636C164.377 174.936 164.077 175.736 164.277 176.536L177.777 232.436C178.577 235.736 182.277 237.436 185.477 236.336C188.677 235.236 190.677 231.736 189.377 228.636L167.077 175.536ZM148.077 160.036C147.077 159.836 146.177 160.436 145.877 161.436L123.677 240.336C122.577 244.336 125.477 248.336 129.477 249.136C133.477 249.936 137.777 247.436 138.277 243.336L149.377 162.136C149.677 161.236 149.077 160.236 148.077 160.036";
  const LCX = 150, LCY = 135; // where the petals converge in the mark's 266×266 box

  const OPTS = {
    quality: 0.5,          // render scale (lower = softer + faster)
    anchorX: 0.84,         // mark centre, as a fraction of width/height
    anchorY: 0.5,
    size: 2.0,             // mark diameter relative to the hero height
    baseAngle: -0.2,       // radians
    drift: 0.012,          // idle rotation speed (rad/s)
  };
  // Petal shading from the mark's centre outwards, as [colour, alpha], using the Alloy palette
  const THEMES = {
    dark: {
      core0: [114,201,248, 0], core: [114,201,248,.18],  // the mark's own cyan
      body:  [131,102,247,.45],                          // purple-500
      sheen: [222,220,236,.95],                          // lavender-200
      edge:  [181,163,250,.5],                           // purple-300
      tip:   [27,20,51,0],                               // purple-900
      blend: 'screen', glow: .55, soft: .75, crisp: .45, light: .2,
    },
    light: {
      core0: [114,201,248, 0], core: [114,201,248,.5],
      body:  [181,163,250,.8],                           // purple-300
      sheen: [131,102,247,.9],                           // purple-500, the deepest band
      edge:  [181,163,250,.75],                          // purple-300
      tip:   [199,196,218,0],                            // lavender-300
      blend: 'source-over', glow: .5, soft: .7, crisp: .4, light: .35,
    },
  };
  const rgba = c => `rgba(${c.join(",")})`;
  const canFilter = "filter" in CanvasRenderingContext2D.prototype;
  const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

  const petals = D.split(/(?=M)/).map((seg, i) => {
    const nums = seg.replace(/H[\d.]+/g, '').match(/-?\d*\.?\d+/g).map(Number);
    let inner = null, outer = null, dmin = Infinity, dmax = -Infinity;
    for (let k = 0; k + 1 < nums.length; k += 2) {
      const x = nums[k], y = nums[k + 1], d = Math.hypot(x - LCX, y - LCY);
      if (d < dmin) { dmin = d; inner = [x, y]; }
      if (d > dmax) { dmax = d; outer = [x, y]; }
    }
    return { path: new Path2D(seg), inner, outer, phase: i * 1.7 + Math.random(), speed: 0.25 + Math.random() * 0.25 };
  });

  // film grain tiles, pre-generated and cycled
  function makeNoise(n, size = 256) {
    const tiles = [];
    for (let t = 0; t < n; t++) {
      const c = document.createElement('canvas'); c.width = c.height = size;
      const x = c.getContext('2d'), img = x.createImageData(size, size), d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() + Math.random() + Math.random()) / 3 * 255;
        d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      x.putImageData(img, 0, 0); tiles.push(c);
    }
    return tiles;
  }

  function mount(host) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const main = document.createElement('canvas');
    const grain = document.createElement('canvas'); grain.className = 'grain';
    const grain2 = document.createElement('canvas'); grain2.className = 'grain grain-2';
    const shade = document.createElement('div'); shade.className = 'shade';
    host.append(main, shade, grain, grain2);
    const ctx = main.getContext('2d');
    const off = document.createElement('canvas'), octx = off.getContext('2d');
    const gctx = grain.getContext('2d'), g2ctx = grain2.getContext('2d');
    const tiles = makeNoise(6);
    const theme = () => isLight() ? THEMES.light : THEMES.dark;
    const tmp = document.createElement('canvas'), tctx = tmp.getContext('2d');

    let W = 0, H = 0, dpr = 1, pad = 0, lastGrain = -1e9, gi = 0;
    function resize() {
      const r = host.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height); dpr = Math.min(devicePixelRatio || 1, 2);
      const q = OPTS.quality;
      main.width = Math.round(W * q); main.height = Math.round(H * q);
      pad = Math.round(180 * q); // draw past the edges so the blur does not fade out there
      off.width = main.width + pad * 2; off.height = main.height + pad * 2;
      grain.width = grain2.width = Math.round(W * dpr); grain.height = grain2.height = Math.round(H * dpr);
      lastGrain = -1e9; drawGrain(performance.now());
      if (reduce) draw(0);
    }

    // pointer: listen on window so it reacts under the copy too
    const tgt = { x: 0, y: 0, px: .7, py: .4, on: 0 }, cur = { x: 0, y: 0, px: .7, py: .4, on: 0 };
    addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      tgt.px = (e.clientX - r.left) / r.width; tgt.py = (e.clientY - r.top) / r.height;
      tgt.x = tgt.px * 2 - 1; tgt.y = tgt.py * 2 - 1; tgt.on = 1;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { tgt.on = 0; tgt.x = 0; tgt.y = 0; });

    const L = (a, b, t) => a + (b - a) * t;
    const start = performance.now();

    function drawPetals(t) {
      const w = main.width, h = main.height, T = theme();
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, off.width, off.height);

      const s = (h * OPTS.size) / 266;
      const cx = w * OPTS.anchorX + cur.x * w * 0.008;
      const cy = h * OPTS.anchorY + cur.y * h * 0.01;
      const ang = OPTS.baseAngle + t * OPTS.drift + cur.x * 0.03 - cur.y * 0.012;

      octx.translate(pad + cx, pad + cy); octx.rotate(ang); octx.scale(s, s); octx.translate(-LCX, -LCY);

      for (const p of petals) {
        // the bright band travels along each petal like light sliding over satin
        const hl = Math.min(.88, Math.max(.22, .55 + .22 * Math.sin(t * p.speed + p.phase) + cur.y * .06 - cur.x * .035));
        const g = octx.createLinearGradient(p.inner[0], p.inner[1], p.outer[0], p.outer[1]);
        g.addColorStop(0, rgba(T.core0));
        g.addColorStop(Math.max(0, hl - .42), rgba(T.core));
        g.addColorStop(Math.max(0, hl - .2), rgba(T.body));
        g.addColorStop(hl, rgba(T.sheen));
        g.addColorStop(Math.min(1, hl + .14), rgba(T.edge));
        g.addColorStop(1, rgba(T.tip));
        octx.fillStyle = g;
        octx.fill(p.path);
      }

      // pointer light, only on the petals (source-atop), like a light catching fabric
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.globalCompositeOperation = 'source-atop';
      const lx = pad + cur.px * w, ly = pad + cur.py * h, lr = Math.max(w, h) * .35;
      const lg = octx.createRadialGradient(lx, ly, 0, lx, ly, lr);
      lg.addColorStop(0, `rgba(255,255,255,${T.light * cur.on})`);
      lg.addColorStop(.4, `rgba(222,220,236,${T.light * .35 * cur.on})`);
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      octx.fillStyle = lg; octx.fillRect(0, 0, off.width, off.height);
      octx.globalCompositeOperation = 'source-over';
    }

    function blurred(radius, alpha) {
      ctx.globalAlpha = alpha;
      if (canFilter) {
        ctx.filter = `blur(${radius}px)`; ctx.drawImage(off, -pad, -pad); ctx.filter = 'none';
        return;
      }
      // no canvas filter: shrink in halves, then scale back up, which blurs by about the same amount
      const steps = Math.max(1, Math.round(Math.log2(radius)));
      let sw = off.width, sh = off.height;
      tmp.width = sw; tmp.height = sh; tctx.globalCompositeOperation = 'copy'; tctx.imageSmoothingQuality = 'high';
      tctx.drawImage(off, 0, 0);
      const sizes = [[sw, sh]];
      for (let i = 0; i < steps; i++) {
        const nw = Math.max(1, Math.ceil(sw / 2)), nh = Math.max(1, Math.ceil(sh / 2));
        tctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, nw, nh); sw = nw; sh = nh; sizes.push([sw, sh]);
      }
      for (let i = steps - 1; i >= 0; i--) {
        const [nw, nh] = sizes[i];
        tctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, nw, nh); sw = nw; sh = nh;
      }
      ctx.drawImage(tmp, -pad, -pad);
    }

    function compose() {
      const w = main.width, h = main.height, q = OPTS.quality, T = theme();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      if (T === THEMES.light) {
        ctx.fillStyle = '#f2f2f9'; // lavender-100, Alloy's light page
      } else {
        const bg = ctx.createRadialGradient(w * .78, h * .3, 0, w * .78, h * .3, Math.max(w, h) * .9);
        bg.addColorStop(0, '#1b1433'); bg.addColorStop(.45, '#120d22'); bg.addColorStop(1, '#0f0f0f');
        ctx.fillStyle = bg;
      }
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = T.blend;
      blurred(90 * q, T.glow);   // wide glow
      blurred(26 * q, T.soft);   // soft body
      blurred(7 * q, T.crisp);   // crisper sheen
      ctx.globalAlpha = 1;
    }

    function drawGrain(now) {
      if (now - lastGrain < 70) return; // ~14fps film flicker
      lastGrain = now; gi = (gi + 1) % tiles.length;
      for (const [c, x, k] of [[grain, gctx, 0], [grain2, g2ctx, 3]]) {
        const pat = x.createPattern(tiles[(gi + k) % tiles.length], 'repeat');
        x.setTransform(1, 0, 0, 1, (Math.random() * 256) | 0, (Math.random() * 256) | 0);
        x.fillStyle = pat; x.fillRect(-256, -256, c.width + 256, c.height + 256);
      }
    }

    function draw(t) { drawPetals(t); compose(); }

    // only animate while the hero is on screen
    let visible = true, raf = 0;
    function frame(now) {
      raf = 0;
      if (!visible) return;
      const t = reduce ? 0 : (now - start) / 1000;
      const e = reduce ? 1 : .02;
      cur.x = L(cur.x, tgt.x, e); cur.y = L(cur.y, tgt.y, e);
      cur.px = L(cur.px, tgt.px, .03); cur.py = L(cur.py, tgt.py, .03);
      cur.on = L(cur.on, tgt.on, .02);
      draw(t);
      if (!reduce) drawGrain(now);
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(es => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    }).observe(host);
    new ResizeObserver(resize).observe(host); resize();
    // redraw at once when the theme changes (matters with reduced motion, where nothing else redraws)
    new MutationObserver(() => draw(reduce ? 0 : (performance.now() - start) / 1000))
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    raf = requestAnimationFrame(frame);
  }

  document.querySelectorAll('.petal-bg').forEach(mount);
})();
