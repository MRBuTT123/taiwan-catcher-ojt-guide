/* ==========================================================================
   KingKong Arcade — Taiwan Catcher 3D Scene Engine (Three.js r128 UMD)
   100% Offline, Procedural Studio Textures, Articulated Gold JS Claw,
   Kawaii Plushies & Snack Pouches, Interactive SOP & Lab Physics
   ========================================================================== */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // Math & Easing Utilities
  // --------------------------------------------------------------------------
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    var c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }

  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function makeRoundedBoxGeometry(w, h, d, r) {
    var shape = new THREE.Shape();
    var hw = w / 2, hh = h / 2;
    r = Math.min(r, hw * 0.45, hh * 0.45);
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    shape.lineTo(hw, hh - r);
    shape.quadraticCurveTo(hw, hh, hw - r, hh);
    shape.lineTo(-hw + r, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    shape.lineTo(-hw, -hh + r);
    shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    var bevel = Math.min(r * 0.45, d * 0.18);
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.002, d - bevel * 2),
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel
    });
    geo.center();
    return geo;
  }

  // --------------------------------------------------------------------------
  // Procedural High-Resolution Canvas Textures (Matching Real Machine Photos!)
  // --------------------------------------------------------------------------
  function drawStar(ctx, cx, cy, rOuter, rInner, fill) {
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = (i * Math.PI) / 4 - Math.PI / 2;
      var rad = i % 2 === 0 ? rOuter : rInner;
      var px = cx + Math.cos(a) * rad;
      var py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawKingKongMascot(ctx, cx, cy, scale, withCape) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    if (withCape) {
      // Red superhero cape
      ctx.fillStyle = '#D9383A';
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-40, 48);
      ctx.lineTo(-82, 118);
      ctx.quadraticCurveTo(-45, 134, -22, 108);
      ctx.lineTo(22, 108);
      ctx.quadraticCurveTo(45, 134, 82, 118);
      ctx.lineTo(40, 48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Body & legs
      ctx.fillStyle = '#533A29';
      roundedRectPath(ctx, -40, 42, 80, 74, 24);
      ctx.fill();
      ctx.stroke();

      // Feet with gold trim
      ctx.fillStyle = '#F7D038';
      ctx.beginPath();
      ctx.ellipse(-26, 122, 19, 10, -0.1, 0, Math.PI * 2);
      ctx.ellipse(26, 122, 19, 10, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Mini plush in left hand
      ctx.fillStyle = '#5B3E2B';
      ctx.beginPath();
      ctx.arc(-85, 42, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D9B99B';
      ctx.beginPath();
      ctx.arc(-85, 46, 12, 0, Math.PI * 2);
      ctx.fill();

      // Yellow snack bag in right hand
      ctx.save();
      ctx.translate(88, 56);
      ctx.rotate(0.18);
      ctx.fillStyle = '#F6CF35';
      roundedRectPath(ctx, -32, -36, 64, 72, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Ears
    ctx.fillStyle = '#533A29';
    ctx.strokeStyle = '#2B1B12';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(-72, -10, 22, 0, Math.PI * 2);
    ctx.arc(72, -10, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.fillStyle = '#533A29';
    ctx.beginPath();
    ctx.ellipse(0, 0, 70, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Face mask
    ctx.fillStyle = '#735742';
    ctx.beginPath();
    ctx.ellipse(-24, -6, 26, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(24, -6, 26, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(0, 22, 46, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Big sparkly star eyes
    [-25, 25].forEach(function (ex) {
      ctx.fillStyle = '#1E1A18';
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(ex, -8, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawStar(ctx, ex, -8, 15, 5.5, '#F8DC36');
    });

    // Big cheerful white toothy grin
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#2B1B12';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-36, 16);
    ctx.quadraticCurveTo(0, 22, 36, 16);
    ctx.quadraticCurveTo(32, 42, 0, 42);
    ctx.quadraticCurveTo(-32, 42, -36, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-28, 29);
    ctx.lineTo(28, 29);
    ctx.stroke();

    // Iconic Vietnamese conical hat (Non La)
    ctx.fillStyle = '#F5C431';
    ctx.strokeStyle = '#2B1B12';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(0, -102);
    ctx.lineTo(-78, -36);
    ctx.quadraticCurveTo(0, -24, 78, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hat weave highlight
    ctx.strokeStyle = 'rgba(255,248,200,0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-42, -55);
    ctx.quadraticCurveTo(0, -47, 42, -55);
    ctx.stroke();

    ctx.restore();
  }

  function makeTexture(canvas, maxAniso) {
    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = Math.min(8, maxAniso || 4);
    tex.needsUpdate = true;
    return tex;
  }

  function createTextures(maxAniso) {
    var textures = {};

    // 1. Interior Back Wall Artwork (KingKong Yellow + Boat + Mascots, Photos 1 & 3)
    (function () {
      var c = document.createElement('canvas');
      c.width = 1024; c.height = 1024;
      var ctx = c.getContext('2d');

      // Vibrant KingKong Yellow base with subtle sunlit gradient
      var grad = ctx.createLinearGradient(0, 0, 0, 1024);
      grad.addColorStop(0, '#FCE328');
      grad.addColorStop(0.65, '#F9D91D');
      grad.addColorStop(1, '#F2C612');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 1024);

      // Subtle playful sunray stripes
      ctx.save();
      ctx.translate(512, 340);
      ctx.fillStyle = 'rgba(255, 252, 210, 0.25)';
      for (var i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-55, -850);
        ctx.lineTo(55, -850);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Subtle tropical island silhouettes
      ctx.fillStyle = 'rgba(255, 248, 190, 0.55)';
      ctx.beginPath();
      ctx.arc(170, 560, 140, Math.PI, 0);
      ctx.arc(840, 580, 180, Math.PI, 0);
      ctx.fill();

      // KINGKONG ARCADE stylized logo near top
      ctx.save();
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.font = '900 108px "Segoe UI", Arial Black, sans-serif';
      ctx.strokeStyle = '#4A2108';
      ctx.lineWidth = 22;
      ctx.strokeText('KINGKONG', 512, 168);
      var lg = ctx.createLinearGradient(0, 82, 0, 178);
      lg.addColorStop(0, '#FFF59D');
      lg.addColorStop(0.55, '#FFC107');
      lg.addColorStop(1, '#F57C00');
      ctx.fillStyle = lg;
      ctx.fillText('KINGKONG', 512, 168);

      ctx.font = '900 72px "Segoe UI", Arial Black, sans-serif';
      ctx.strokeStyle = '#3B1406';
      ctx.lineWidth = 18;
      ctx.strokeText('ARCADE', 512, 240);
      ctx.fillStyle = '#E53935';
      ctx.fillText('ARCADE', 512, 240);
      ctx.restore();

      // Fishing rod arc (like Photo 3)
      ctx.strokeStyle = '#2B2B2B';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(645, 535);
      ctx.quadraticCurveTo(840, 290, 935, 505);
      ctx.quadraticCurveTo(960, 620, 880, 740);
      ctx.stroke();

      // Mascot 1 (Left): Yellow Pirate Cat with red bandana & star eyes
      ctx.save();
      ctx.translate(295, 510);
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 9;
      ctx.fillStyle = '#FFEA3B';
      // Ears
      ctx.beginPath();
      ctx.moveTo(-62, -55); ctx.lineTo(-48, -110); ctx.lineTo(-8, -72);
      ctx.moveTo(10, -72); ctx.lineTo(52, -112); ctx.lineTo(66, -52);
      ctx.fill(); ctx.stroke();
      // Red pirate bandana
      ctx.fillStyle = '#E53935';
      ctx.beginPath();
      ctx.moveTo(-78, -42); ctx.quadraticCurveTo(-28, -95, 22, -62);
      ctx.lineTo(-55, -20); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Face
      ctx.fillStyle = '#FFEA3B';
      ctx.beginPath();
      ctx.ellipse(0, 0, 84, 72, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Star eyes
      [-28, 28].forEach(function (ex) {
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(ex, -8, 25, 0, Math.PI * 2); ctx.fill();
        drawStar(ctx, ex, -8, 20, 7, '#FFF7CC');
      });
      // Cute cat mouth
      ctx.fillStyle = '#E53935';
      ctx.beginPath(); ctx.arc(0, 26, 13, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Mascot 2 (Center): Funny Brown Water Buffalo Captain
      ctx.save();
      ctx.translate(515, 480);
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 10;
      // Horns
      ctx.fillStyle = '#4B3A2F';
      ctx.beginPath();
      ctx.ellipse(-96, -42, 34, 18, -0.5, 0, Math.PI * 2);
      ctx.ellipse(96, -42, 34, 18, 0.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Body & Head
      ctx.fillStyle = '#6C5343';
      ctx.beginPath();
      ctx.ellipse(0, 12, 92, 98, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Pirate Hat
      ctx.fillStyle = '#4A3F38';
      ctx.beginPath();
      ctx.ellipse(0, -82, 74, 24, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Red X scar
      ctx.strokeStyle = '#E53935';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(22, -32); ctx.lineTo(44, -10);
      ctx.moveTo(44, -32); ctx.lineTo(22, -10);
      ctx.stroke();
      // Big grin
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 6;
      roundedRectPath(ctx, -40, 22, 80, 32, 14);
      ctx.fill(); ctx.stroke();
      ctx.restore();

      // Mascot 3 (Right): KingKong Monkey wearing Non La
      drawKingKongMascot(ctx, 735, 510, 0.95, false);

      // Wooden Pirate Boat Hull
      ctx.save();
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 11;
      ctx.fillStyle = '#C9782E';
      ctx.beginPath();
      ctx.moveTo(190, 595);
      ctx.lineTo(390, 622);
      ctx.lineTo(820, 588);
      ctx.lineTo(758, 765);
      ctx.lineTo(260, 765);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Plank seams
      ctx.strokeStyle = '#6E3B10';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(222, 665); ctx.lineTo(790, 650);
      ctx.moveTo(242, 718); ctx.lineTo(772, 708);
      ctx.stroke();

      // Bright yellow boat gunwale rim
      ctx.fillStyle = '#FBE230';
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(184, 585);
      ctx.lineTo(395, 614);
      ctx.lineTo(830, 576);
      ctx.lineTo(822, 608);
      ctx.lineTo(392, 642);
      ctx.lineTo(192, 614);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // White Cartoon Ocean Waves
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = '#2B1B12';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(130, 795);
      ctx.quadraticCurveTo(220, 720, 325, 768);
      ctx.quadraticCurveTo(435, 700, 550, 760);
      ctx.quadraticCurveTo(670, 695, 790, 762);
      ctx.quadraticCurveTo(855, 745, 900, 795);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sparkle accents
      drawStar(ctx, 130, 290, 26, 8, '#FFFBE0');
      drawStar(ctx, 885, 285, 30, 9, '#FFFBE0');
      drawStar(ctx, 180, 405, 18, 6, '#FFFBE0');

      textures.backWall = makeTexture(c, maxAniso);
    })();

    // 2. White Carriage Box Yellow KingKong Sticker (Photos 3 & 4)
    (function () {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#F5DA24';
      ctx.fillRect(0, 0, 512, 512);
      drawKingKongMascot(ctx, 256, 232, 1.52, true);
      textures.carriageSticker = makeTexture(c, maxAniso);
    })();

    // 3. PRIZE OUT Glowing Front-Left Chute Door (Photo 1)
    (function () {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#F7DC28';
      ctx.fillRect(0, 0, 512, 512);

      // Black rounded inner frame
      ctx.strokeStyle = '#1E1A16';
      ctx.lineWidth = 24;
      roundedRectPath(ctx, 36, 36, 440, 440, 56);
      ctx.stroke();

      // Bold tilted comic "PRIZE OUT"
      ctx.save();
      ctx.translate(256, 262);
      ctx.rotate(-0.14);
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.font = '900 116px "Segoe UI", Arial Black, sans-serif';
      ctx.strokeStyle = '#1F130B';
      ctx.lineWidth = 24;
      ctx.strokeText('PRIZE', 0, -24);
      ctx.fillStyle = '#FFC800';
      ctx.fillText('PRIZE', 0, -24);

      ctx.font = '900 124px "Segoe UI", Arial Black, sans-serif';
      ctx.strokeText('OUT', 4, 96);
      ctx.fillStyle = '#E62E2D';
      ctx.fillText('OUT', 4, 96);
      ctx.restore();

      textures.prizeOut = makeTexture(c, maxAniso);
    })();

    // 4. WELCOME Circular Left-Side Decal (Photo 1)
    (function () {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      var ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 512, 512);

      // Outer yellow badge circle
      ctx.fillStyle = '#F6D924';
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.fill();

      // Inner blue circle
      ctx.fillStyle = '#2F88C7';
      ctx.beginPath();
      ctx.arc(256, 272, 164, 0, Math.PI * 2);
      ctx.fill();

      // WELCOME text arc at top
      ctx.fillStyle = '#D93B2B';
      ctx.font = '900 58px "Segoe UI", Arial Black, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WELCOME', 256, 98);

      drawKingKongMascot(ctx, 256, 286, 1.12, false);

      textures.welcomeDecal = makeTexture(c, maxAniso);
    })();

    // 5. Top Canopy Marquee Banner (Photo 1)
    (function () {
      var c = document.createElement('canvas');
      c.width = 1024; c.height = 256;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#FCE328');
      g.addColorStop(1, '#F0C00E');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 256);

      // Dark emblem pill on right/center
      ctx.fillStyle = '#2B180B';
      roundedRectPath(ctx, 232, 42, 560, 172, 34);
      ctx.fill();
      ctx.strokeStyle = '#FFF5B8';
      ctx.lineWidth = 8;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.font = '900 66px "Segoe UI", Arial Black, sans-serif';
      ctx.fillStyle = '#FFD533';
      ctx.fillText('KINGKONG', 512, 118);

      ctx.font = '900 44px "Segoe UI", Arial Black, sans-serif';
      ctx.fillStyle = '#FF4B4B';
      ctx.fillText('ARCADE • TAIWAN CATCHER', 512, 176);

      drawKingKongMascot(ctx, 118, 134, 0.72, false);
      drawKingKongMascot(ctx, 906, 134, 0.72, false);

      textures.canopyBanner = makeTexture(c, maxAniso);
    })();

    // 6. JS Claw Glossy Black Middle Band with Silver/Gold Logo (Photos 2 & 4)
    (function () {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 192;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#0D0F14';
      ctx.fillRect(0, 0, 512, 192);

      // Subtle glossy horizontal specular band
      var sg = ctx.createLinearGradient(0, 0, 0, 192);
      sg.addColorStop(0, 'rgba(255,255,255,0.16)');
      sg.addColorStop(0.25, 'rgba(255,255,255,0.03)');
      sg.addColorStop(0.8, 'rgba(0,0,0,0.2)');
      sg.addColorStop(1, 'rgba(255,255,255,0.12)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, 512, 192);

      // Repeat JS calligraphic logo twice around cylinder
      [128, 384].forEach(function (cx) {
        ctx.save();
        ctx.translate(cx, 98);
        // Holographic swooshes
        var hg = ctx.createLinearGradient(-70, -45, 70, 45);
        hg.addColorStop(0, '#E2E8F0');
        hg.addColorStop(0.35, '#93C5FD');
        hg.addColorStop(0.65, '#FDE047');
        hg.addColorStop(1, '#F8FAFC');

        ctx.strokeStyle = hg;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(-20, 0, 46, Math.PI * 0.65, Math.PI * 1.65);
        ctx.stroke();

        ctx.font = 'italic 900 84px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = hg;
        ctx.fillText('JS', 8, 4);
        ctx.restore();
      });

      textures.jsBand = makeTexture(c, maxAniso);
    })();

    // 7. Cardboard Filler Box Texture (Photo 4)
    (function () {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#B88B5A';
      ctx.fillRect(0, 0, 512, 512);

      // Subtle corrugated paper lines
      ctx.fillStyle = 'rgba(72, 46, 20, 0.08)';
      for (var y = 0; y < 512; y += 6) {
        ctx.fillRect(0, y, 512, 2);
      }

      // Packing tape strip across center
      ctx.fillStyle = 'rgba(218, 184, 134, 0.55)';
      ctx.fillRect(0, 224, 512, 64);

      // Stenciled label
      ctx.strokeStyle = 'rgba(55, 34, 16, 0.55)';
      ctx.lineWidth = 5;
      ctx.strokeRect(36, 36, 440, 440);
      ctx.fillStyle = 'rgba(55, 34, 16, 0.6)';
      ctx.font = '800 32px Consolas, monospace';
      ctx.fillText('FILLER BASE BOX', 64, 108);
      ctx.font = '700 22px Consolas, monospace';
      ctx.fillText('KINGKONG ARCADE SOP', 64, 146);

      textures.cardboard = makeTexture(c, maxAniso);
    })();

    // 8. Glossy Foil Snack Bags (4 colorful variants matching Photo 4!)
    var snackSpecs = [
      { bg1: '#D91B9B', bg2: '#8B0C68', stripe: '#FFE14D', title: 'CRISPY', sub: 'BERRY' },
      { bg1: '#1E88E5', bg2: '#0D47A1', stripe: '#7DD3FC', title: 'POTATO', sub: 'CHIPS' },
      { bg1: '#F59E0B', bg2: '#C2410C', stripe: '#FEF08A', title: 'CHEESE', sub: 'CRUNCH' },
      { bg1: '#E11D48', bg2: '#881337', stripe: '#FDE047', title: 'SPICY', sub: 'SNACK' }
    ];
    textures.snacks = snackSpecs.map(function (sp) {
      var c = document.createElement('canvas');
      c.width = 256; c.height = 320;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 256, 320);
      g.addColorStop(0, sp.bg1);
      g.addColorStop(0.5, sp.bg2);
      g.addColorStop(1, sp.bg1);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 320);

      // Foil glossy diagonal highlight
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.moveTo(0, 60); ctx.lineTo(256, 15); ctx.lineTo(256, 75); ctx.lineTo(0, 120);
      ctx.closePath();
      ctx.fill();

      // Banner
      ctx.fillStyle = sp.stripe;
      roundedRectPath(ctx, 24, 54, 208, 92, 18);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#1E1B18';
      ctx.font = '900 36px "Segoe UI", Arial Black, sans-serif';
      ctx.fillText(sp.title, 128, 102);
      ctx.font = '800 22px "Segoe UI", sans-serif';
      ctx.fillStyle = sp.bg2;
      ctx.fillText(sp.sub, 128, 134);

      // Snack chip circles graphic
      ctx.fillStyle = '#FCD34D';
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 4;
      [[90, 208, 28], [150, 218, 32], [122, 188, 24]].forEach(function (pt) {
        ctx.beginPath();
        ctx.ellipse(pt[0], pt[1], pt[2], pt[2] * 0.72, 0.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      });

      // White barcode badge
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(156, 260, 72, 34);
      ctx.fillStyle = '#111827';
      for (var bx = 162; bx < 222; bx += 5) {
        ctx.fillRect(bx, 264, (bx % 3 === 0 ? 3 : 1.5), 26);
      }
      return makeTexture(c, maxAniso);
    });

    // 9. Studio Pedestal Floor Ring Grid
    (function () {
      var c = document.createElement('canvas');
      c.width = 1024; c.height = 1024;
      var ctx = c.getContext('2d');
      var g = ctx.createRadialGradient(512, 512, 40, 512, 512, 512);
      g.addColorStop(0, '#222e44');
      g.addColorStop(0.55, '#131b2b');
      g.addColorStop(1, '#0a0f18');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 1024);

      // Subtle precision rings
      [180, 290, 400, 485].forEach(function (r, idx) {
        ctx.strokeStyle = idx === 2 ? 'rgba(245, 184, 0, 0.25)' : 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = idx === 2 ? 3 : 2;
        ctx.beginPath();
        ctx.arc(512, 512, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Subtle crosshair ticks
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 2;
      for (var a = 0; a < 12; a++) {
        var ang = (a * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(512 + Math.cos(ang) * 290, 512 + Math.sin(ang) * 290);
        ctx.lineTo(512 + Math.cos(ang) * 485, 512 + Math.sin(ang) * 485);
        ctx.stroke();
      }
      textures.studioFloor = makeTexture(c, maxAniso);
    })();

    // 10. Drink Bottle & Canister Tube Labels (3 realistic variants echoing drink_tea, drink_soda, drink_tube!)
    var drinkSpecs = [
      { bg1: '#1b4d2e', bg2: '#0f2f1c', band: '#f5d76e', title: 'MUGI', sub: 'GREEN TEA', darkText: true },
      { bg1: '#059669', bg2: '#047857', band: '#fef08a', title: 'SODA', sub: 'LEMON LIME', darkText: true },
      { bg1: '#d9261c', bg2: '#991b1b', band: '#fbbf24', title: 'CRISPS', sub: 'POTATO TUBE', darkText: true }
    ];
    textures.drinks = drinkSpecs.map(function (sp) {
      var c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 256, 256);
      g.addColorStop(0, sp.bg1);
      g.addColorStop(1, sp.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);

      // Decorative horizontal highlight bands
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(0, 22, 256, 16);
      ctx.fillRect(0, 218, 256, 14);

      // Bold label badge repeated twice around cylinder
      [64, 192].forEach(function (cx) {
        ctx.fillStyle = sp.band;
        roundedRectPath(ctx, cx - 54, 68, 108, 120, 14);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#1e1a16';
        ctx.font = '900 28px "Segoe UI", Arial Black, sans-serif';
        ctx.fillText(sp.title, cx, 120);
        ctx.font = '800 13px "Segoe UI", sans-serif';
        ctx.fillStyle = sp.bg2;
        ctx.fillText(sp.sub, cx, 148);
        ctx.fillStyle = sp.bg1;
        ctx.fillRect(cx - 32, 162, 64, 8);
      });
      return makeTexture(c, maxAniso);
    });

    // 11. Prize Box Graphics (3 variants echoing box_cookies, box_oreo, & kawaii box!)
    var boxSpecs = [
      { bg1: '#1d4ed8', bg2: '#1e3a8a', panel: '#fef3c7', accent: '#d97706', title: 'CARAMEL', sub: 'SALT COOKIES', cookie: true },
      { bg1: '#1e40af', bg2: '#0f172a', panel: '#e0f2fe', accent: '#38bdf8', title: 'OREO', sub: 'CHOCO CREME', cookie: true },
      { bg1: '#be185d', bg2: '#831843', panel: '#fce7f3', accent: '#f472b6', title: 'KAWAII', sub: 'SNACK BOX', cookie: false }
    ];
    textures.boxes = boxSpecs.map(function (sp) {
      var c = document.createElement('canvas');
      c.width = 320; c.height = 200;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 320, 200);
      g.addColorStop(0, sp.bg1);
      g.addColorStop(1, sp.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 320, 200);

      // Crisp inner border
      ctx.strokeStyle = sp.accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, 300, 180);

      // Left illustrated panel
      ctx.fillStyle = sp.panel;
      roundedRectPath(ctx, 22, 26, 178, 148, 12);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = sp.bg2;
      ctx.font = '900 32px "Segoe UI", Arial Black, sans-serif';
      ctx.fillText(sp.title, 111, 92);
      ctx.font = '800 16px "Segoe UI", sans-serif';
      ctx.fillStyle = sp.accent;
      ctx.fillText(sp.sub, 111, 126);

      // Right appetizing graphic (cookie or star emblem)
      ctx.save();
      ctx.translate(254, 100);
      if (sp.cookie) {
        ctx.fillStyle = sp.title === 'OREO' ? '#1e1b18' : '#d4943a';
        ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = sp.title === 'OREO' ? '#f8fafc' : '#92400e';
        ctx.lineWidth = 5; ctx.stroke();
        ctx.fillStyle = sp.title === 'OREO' ? '#f8fafc' : '#fef3c7';
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
      } else {
        drawStar(ctx, 0, 0, 40, 16, '#fde047');
      }
      ctx.restore();
      return makeTexture(c, maxAniso);
    });

    // 12. Jumbo Big Bag 5-Pack Graphics (echoing bigbag_shin_red, bigbag_shin_mix, bigbag_vs_snack!)
    var bigBagSpecs = [
      { bg1: '#dc2626', bg2: '#991b1b', badge: '#18181b', accent: '#fde047', symbol: '辛', title: 'SPICY RAMEN', sub: '5-PACK JUMBO' },
      { bg1: '#ea580c', bg2: '#9a3412', badge: '#1c1917', accent: '#fef08a', symbol: '辣', title: 'KIMCHI MIX', sub: '5-PACK JUMBO' },
      { bg1: '#a7f3d0', bg2: '#6ee7b7', badge: '#dc2626', accent: '#ffffff', symbol: '福', title: 'VERMICELLI', sub: '5-PACK BIG BAG' }
    ];
    textures.bigBags = bigBagSpecs.map(function (sp) {
      var c = document.createElement('canvas');
      c.width = 320; c.height = 260;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 320, 260);
      g.addColorStop(0, sp.bg1);
      g.addColorStop(0.55, sp.bg2);
      g.addColorStop(1, sp.bg1);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 320, 260);

      // Glossy plastic wrap sheen
      ctx.fillStyle = 'rgba(255,255,255,0.20)';
      ctx.beginPath();
      ctx.moveTo(0, 48); ctx.lineTo(320, 10); ctx.lineTo(320, 62); ctx.lineTo(0, 104);
      ctx.closePath();
      ctx.fill();

      // Dramatic centerpiece circle emblem
      ctx.fillStyle = sp.badge;
      ctx.beginPath(); ctx.arc(160, 114, 58, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = sp.accent;
      ctx.lineWidth = 6; ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = sp.accent;
      ctx.font = '900 66px "Segoe UI", sans-serif';
      ctx.fillText(sp.symbol, 160, 118);

      // Bottom 5-pack band
      ctx.fillStyle = 'rgba(24, 20, 18, 0.84)';
      roundedRectPath(ctx, 26, 186, 268, 54, 10);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.font = '900 22px "Segoe UI", Arial Black, sans-serif';
      ctx.fillText(sp.title, 160, 206);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 13px "Segoe UI", sans-serif';
      ctx.fillText(sp.sub, 160, 228);

      return makeTexture(c, maxAniso);
    });

    return textures;
  }

  // --------------------------------------------------------------------------
  // Kawaii Plush & Foil Snack Builders (Shared Geometries for 60 FPS)
  // --------------------------------------------------------------------------
  var PLUSH_PALETTES = [
    { fur: 0xffeef4, dress: 0xff8fbd, bow: 0xff4f97, earIn: 0xffc1dc }, // Hello Kitty Pink
    { fur: 0xffd1e5, dress: 0xff9ec7, bow: 0xffe066, earIn: 0xffa6cb }, // Pastel Sakura Pink
    { fur: 0xfff7ec, dress: 0x8fd3ff, bow: 0x38bdf8, earIn: 0xffd5e5 }, // Cream & Sky Blue
    { fur: 0xefe5ff, dress: 0xc4a1ff, bow: 0xff7eb9, earIn: 0xdcc8ff }, // Soft Lavender
    { fur: 0xfff0e5, dress: 0xffb38a, bow: 0xf43f5e, earIn: 0xffcfb5 }  // Peach Bunny-Cat
  ];

  function createPlushGeometries() {
    return {
      head: new THREE.SphereGeometry(0.056, 20, 16),
      body: new THREE.SphereGeometry(0.050, 18, 14),
      ear: new THREE.ConeGeometry(0.022, 0.042, 12),
      earIn: new THREE.ConeGeometry(0.013, 0.028, 10),
      eye: new THREE.SphereGeometry(0.0075, 10, 8),
      nose: new THREE.SphereGeometry(0.0065, 10, 8),
      blush: new THREE.SphereGeometry(0.011, 10, 8),
      limb: new THREE.SphereGeometry(0.020, 12, 10),
      bowLoop: new THREE.SphereGeometry(0.015, 10, 8),
      bowKnot: new THREE.SphereGeometry(0.0085, 10, 8)
    };
  }

  function createKawaiiPlush(geos, paletteIndex, scale) {
    var pal = PLUSH_PALETTES[paletteIndex % PLUSH_PALETTES.length];
    var g = new THREE.Group();
    scale = scale || 1.0;

    var furMat = new THREE.MeshStandardMaterial({ color: pal.fur, roughness: 0.85, metalness: 0.02 });
    var dressMat = new THREE.MeshStandardMaterial({ color: pal.dress, roughness: 0.78, metalness: 0.04 });
    var bowMat = new THREE.MeshStandardMaterial({ color: pal.bow, roughness: 0.55, metalness: 0.08 });
    var earInMat = new THREE.MeshStandardMaterial({ color: pal.earIn, roughness: 0.8 });
    var eyeMat = new THREE.MeshStandardMaterial({ color: 0x16161d, roughness: 0.15, metalness: 0.2 });
    var noseMat = new THREE.MeshStandardMaterial({ color: 0xffca28, roughness: 0.35 });
    var blushMat = new THREE.MeshStandardMaterial({ color: 0xff85b3, roughness: 0.8 });

    // Body (plump dress torso)
    var body = new THREE.Mesh(geos.body, dressMat);
    body.scale.set(1.05, 1.05, 0.92);
    body.position.set(0, 0.052, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Wide kawaii head (Sanrio proportion!)
    var head = new THREE.Mesh(geos.head, furMat);
    head.scale.set(1.22, 0.98, 0.96);
    head.position.set(0, 0.132, 0.004);
    head.castShadow = true;
    head.receiveShadow = true;
    g.add(head);

    // Left & Right Ears
    [-1, 1].forEach(function (side) {
      var ear = new THREE.Mesh(geos.ear, furMat);
      ear.position.set(side * 0.042, 0.178, 0.002);
      ear.rotation.z = -side * 0.32;
      ear.castShadow = true;
      g.add(ear);

      var earIn = new THREE.Mesh(geos.earIn, earInMat);
      earIn.position.set(side * 0.041, 0.176, 0.011);
      earIn.rotation.z = -side * 0.32;
      g.add(earIn);
    });

    // Cute 3D Ribbon Bow on left ear (+X side when facing viewer)
    var bowGroup = new THREE.Group();
    bowGroup.position.set(0.038, 0.174, 0.025);
    bowGroup.rotation.z = -0.35;
    var bl1 = new THREE.Mesh(geos.bowLoop, bowMat);
    bl1.scale.set(1.15, 0.82, 0.65);
    bl1.position.x = -0.014;
    var bl2 = new THREE.Mesh(geos.bowLoop, bowMat);
    bl2.scale.set(1.15, 0.82, 0.65);
    bl2.position.x = 0.014;
    var bKnot = new THREE.Mesh(geos.bowKnot, bowMat);
    bowGroup.add(bl1, bl2, bKnot);
    g.add(bowGroup);

    // Glossy dark eyes (+Z front)
    [-0.025, 0.025].forEach(function (ex) {
      var eye = new THREE.Mesh(geos.eye, eyeMat);
      eye.scale.set(0.85, 1.12, 0.65);
      eye.position.set(ex, 0.134, 0.054);
      g.add(eye);
    });

    // Golden-yellow oval nose
    var nose = new THREE.Mesh(geos.nose, noseMat);
    nose.scale.set(1.3, 0.85, 0.65);
    nose.position.set(0, 0.123, 0.058);
    g.add(nose);

    // Pink cheek blushes
    [-0.041, 0.041].forEach(function (bx) {
      var blush = new THREE.Mesh(geos.blush, blushMat);
      blush.scale.set(1.1, 0.65, 0.35);
      blush.position.set(bx, 0.122, 0.047);
      g.add(blush);
    });

    // Stubby arms & feet
    [-1, 1].forEach(function (side) {
      var arm = new THREE.Mesh(geos.limb, furMat);
      arm.scale.set(1.0, 0.82, 0.9);
      arm.position.set(side * 0.052, 0.070, 0.016);
      arm.castShadow = true;
      g.add(arm);

      var foot = new THREE.Mesh(geos.limb, furMat);
      foot.scale.set(0.95, 0.72, 1.25);
      foot.position.set(side * 0.028, 0.014, 0.018);
      foot.castShadow = true;
      g.add(foot);
    });

    g.scale.setScalar(scale);
    return g;
  }

  function createSnackBag(snackTextures, variantIndex, scale) {
    var g = new THREE.Group();
    scale = scale || 1.0;
    var tex = snackTextures[variantIndex % snackTextures.length];
    var mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.36
    });
    var sealMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.3,
      metalness: 0.65
    });

    // Puffed pillow body
    var pillow = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 14), mat);
    pillow.scale.set(0.95, 1.26, 0.44);
    pillow.position.y = 0.095;
    pillow.castShadow = true;
    pillow.receiveShadow = true;
    g.add(pillow);

    // Top & bottom crimped foil heat-seals
    var topSeal = new THREE.Mesh(new THREE.BoxGeometry(0.142, 0.018, 0.008), sealMat);
    topSeal.position.set(0, 0.195, 0);
    var botSeal = new THREE.Mesh(new THREE.BoxGeometry(0.142, 0.018, 0.008), sealMat);
    botSeal.position.set(0, 0.006, 0);
    g.add(topSeal, botSeal);

    g.scale.setScalar(scale);
    return g;
  }

  function createDrinkBottle(drinkTextures, variantIndex, scale) {
    var g = new THREE.Group();
    scale = scale || 1.0;
    var v = variantIndex % drinkTextures.length;
    var labelTex = drinkTextures[v];

    if (v === 2) {
      // Cylindrical chip/drink canister tube (like Mister Potato in drink_tube.jpg)
      var tubeBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.205, 18),
        new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.36, metalness: 0.14 })
      );
      tubeBody.position.y = 0.105;
      tubeBody.castShadow = true;
      tubeBody.receiveShadow = true;
      var tubeLid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.034, 0.034, 0.016, 18),
        new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.35 })
      );
      tubeLid.position.y = 0.212;
      var tubeBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.008, 18),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.72 })
      );
      tubeBase.position.y = 0.004;
      g.add(tubeBody, tubeLid, tubeBase);
    } else {
      // Realistic PET Drink Bottle (Tea or Soda)
      var liquidColor = v === 0 ? 0x6b3f16 : 0x22c55e;
      var capColor = v === 0 ? 0xf8fafc : 0x16a34a;
      var petMat = new THREE.MeshStandardMaterial({
        color: liquidColor,
        roughness: 0.18,
        metalness: 0.08
      });
      var labelMat = new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.26,
        metalness: 0.12
      });
      var capMat = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.42 });

      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.142, 16), petMat);
      body.position.y = 0.072;
      body.castShadow = true;
      body.receiveShadow = true;

      var sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.0322, 0.0322, 0.082, 18, 1, true), labelMat);
      sleeve.position.y = 0.082;

      var shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.031, 0.044, 16), petMat);
      shoulder.position.y = 0.165;
      shoulder.castShadow = true;

      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0155, 0.0155, 0.018, 14), capMat);
      cap.position.y = 0.196;

      g.add(body, sleeve, shoulder, cap);
    }

    g.scale.setScalar(scale);
    return g;
  }

  function createPrizeBox(boxTextures, variantIndex, w, h, d) {
    var v = variantIndex % boxTextures.length;
    var faceTex = boxTextures[v];
    var sideColors = [0x1e3a8a, 0x172554, 0x831843];
    var faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.44, metalness: 0.06 });
    var sideMat = new THREE.MeshStandardMaterial({ color: sideColors[v], roughness: 0.52, metalness: 0.05 });

    var mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w || 0.175, h || 0.072, d || 0.105),
      [sideMat, sideMat, faceMat, sideMat, faceMat, faceMat]
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function createBigBagPack(bigBagTextures, variantIndex, scale) {
    var g = new THREE.Group();
    scale = scale || 1.0;
    var v = variantIndex % bigBagTextures.length;
    var tex = bigBagTextures[v];
    var baseColors = [0xc81e1e, 0xd9480f, 0x86efac];
    var sealColors = [0xef4444, 0xf97316, 0x6ee7b7];

    var shellMat = new THREE.MeshStandardMaterial({
      color: baseColors[v],
      roughness: 0.28,
      metalness: 0.22
    });
    var artMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.26,
      metalness: 0.18
    });
    var sealMat = new THREE.MeshStandardMaterial({
      color: sealColors[v],
      roughness: 0.34,
      metalness: 0.35
    });

    // Plump pillow-brick 5-pack shape (matching bigbag_shin_red.jpg & bigbag_vs_snack.jpg!)
    var packGeo = makeRoundedBoxGeometry(0.184, 0.128, 0.114, 0.028);
    var pack = new THREE.Mesh(packGeo, shellMat);
    pack.castShadow = true;
    pack.receiveShadow = true;
    g.add(pack);

    // Crisp graphic label plates on front, back & top so artwork stays razor sharp on plump body
    var frontArt = new THREE.Mesh(new THREE.PlaneGeometry(0.150, 0.100), artMat);
    frontArt.position.set(0, 0, 0.0585);
    var backArt = new THREE.Mesh(new THREE.PlaneGeometry(0.150, 0.100), artMat);
    backArt.rotation.y = Math.PI;
    backArt.position.set(0, 0, -0.0585);
    var topArt = new THREE.Mesh(new THREE.PlaneGeometry(0.150, 0.090), artMat);
    topArt.rotation.x = -Math.PI / 2;
    topArt.position.set(0, 0.0655, 0);
    g.add(frontArt, backArt, topArt);

    // Side crimped foil seams
    [-0.096, 0.096].forEach(function (sx) {
      var fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.108, 0.012), sealMat);
      fin.position.set(sx, 0, 0);
      g.add(fin);
    });

    g.scale.setScalar(scale);
    return g;
  }

  // --------------------------------------------------------------------------
  // Main 3D Scene Controller
  // --------------------------------------------------------------------------
  function CatcherScene(canvasEl, calloutLayerEl, callbacks) {
    this.canvas = canvasEl;
    this.calloutLayer = calloutLayerEl;
    this.callbacks = callbacks || {};

    this.clock = new THREE.Clock();
    this.elapsed = 0;

    // App-driven visual state
    this.mode = 'technique'; // 'technique' | 'sop' | 'lab'
    this.glassVisible = true;
    this.autoSpin = false;

    // Tab 1 state
    this.techPlaying = true;
    this.techSpeed = 1.0;
    this.techVoltMode = 'noskill'; // 'noskill' | 'skill'
    this.techTime = 0;
    this.techCycleDuration = 7.4;

    // Tab 2 SOP state (supports all 5 goods types!)
    this.sopGoodsType = 'plush'; // 'plush' | 'snack' | 'drink' | 'box' | 'bigbag'
    this.sopStep = 1;
    this.rubberSleeve = 'black'; // 'black' | 'white'
    this.chuteGap = 0.42;        // 0..1
    this.barrierRatio = 0.50;    // 0.30..0.85

    // Tab 3 Lab state
    this.labPreset = 'plush';    // 'plush' | 'snack'
    this.labVoltMode = 'figure';
    this.labStrongV = 30;
    this.labMidV1 = 50;
    this.labBK = 5;              // 1..10
    this.labBM = 68;             // 30..100
    this.labBC = 2.5;            // 0..5
    this.labTesting = false;
    this.labTestT = 0;
    this.labTestDuration = 6.2;
    this.labTestOutcome = null;

    // Camera transition state
    this.camAnim = null;

    // Live claw kinematic state
    this.clawState = {
      gx: 0.14,
      gz: 0.12,
      cordLen: 0.06,
      swingX: 0,
      swingZ: 0,
      open: 0.65
    };

    // Callout pin registry
    this.pinElements = {};
    this.pinDefs = [];
    this.labelsVisible = true;

    // Win celebration particles
    this.sparklePool = [];
    this.sparkleActive = 0;

    this._initRenderer();
    this._initEnvironment();
    this.textures = createTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.plushGeos = createPlushGeometries();

    this._buildStudioPedestal();
    this._buildCabinet();
    this._buildGantryAndClaw();
    this._buildDisplayGroups();
    this._buildTrainingOverlays();
    this._buildSparkles();

    this.setCameraPreset('default', true);
    this.setMode('technique');

    this._bindResize();
    this._animate();
  }

  CatcherScene.prototype._initRenderer = function () {
    this.scene = new THREE.Scene();
    // Clean Omsom-inspired warm cream seamless gallery studio (NO dark grid!)
    this.scene.background = new THREE.Color(0xf5f0df);
    this.scene.fog = new THREE.Fog(0xf5f0df, 9.0, 20.0);

    var w = this.canvas.clientWidth || window.innerWidth - 360;
    var h = this.canvas.clientHeight || window.innerHeight - 54;

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.05, 40);
    this.camera.position.set(1.68, 1.88, 2.28);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 0.55;
    this.controls.maxDistance = 5.2;
    this.controls.maxPolarAngle = Math.PI * 0.492;
    this.controls.target.set(0, 1.15, 0);

    var self = this;
    this.controls.addEventListener('start', function () {
      self.camAnim = null;
    });
  };

  CatcherScene.prototype._initEnvironment = function () {
    // Bright, calm editorial gallery lighting (soft natural warmth + crisp cabinet edge definition)
    var hemi = new THREE.HemisphereLight(0xfffef8, 0xd8cdb8, 0.92);
    this.scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xfffaf0, 1.18);
    keyLight.position.set(2.9, 4.6, 3.1);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.camera.left = -2.0;
    keyLight.shadow.camera.right = 2.0;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -0.5;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Subtle cool back-left rim light so matte-white cabinet silhouettes cleanly against warm cream
    var rimLight = new THREE.DirectionalLight(0xdbeafe, 0.52);
    rimLight.position.set(-2.8, 2.6, -2.4);
    this.scene.add(rimLight);

    // Gentle front-left fill
    var fillLight = new THREE.DirectionalLight(0xfff3d6, 0.32);
    fillLight.position.set(-2.2, 1.4, 2.4);
    this.scene.add(fillLight);

    // Interior Bright Arcade Showcase LEDs (inside upper cabinet ceiling)
    this.interiorLed1 = new THREE.PointLight(0xfffdf5, 0.95, 2.4, 1.6);
    this.interiorLed1.position.set(-0.22, 1.82, 0.14);
    this.scene.add(this.interiorLed1);

    this.interiorLed2 = new THREE.PointLight(0xfffdf5, 0.88, 2.4, 1.6);
    this.interiorLed2.position.set(0.24, 1.82, -0.05);
    this.scene.add(this.interiorLed2);

    // Front-Left PRIZE OUT Red Neon Glow Light
    this.prizeOutLight = new THREE.PointLight(0xff2238, 0.72, 1.3, 2.0);
    this.prizeOutLight.position.set(-0.25, 0.36, 0.62);
    this.scene.add(this.prizeOutLight);

    // Chute Interior Purple Accent Light
    this.chuteLight = new THREE.PointLight(0x8b5cf6, 0.55, 0.95, 2.0);
    this.chuteLight.position.set(-0.26, 0.64, 0.25);
    this.scene.add(this.chuteLight);
  };

  CatcherScene.prototype._buildStudioPedestal = function () {
    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    // Clean seamless shadow-catcher floor — ZERO gridlines, ZERO neon rings!
    var shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ color: 0x2b2218, opacity: 0.14 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.0;
    shadowPlane.receiveShadow = true;
    this.worldGroup.add(shadowPlane);
  };

  CatcherScene.prototype._buildCabinet = function () {
    var cab = new THREE.Group();
    this.cabinetGroup = cab;
    this.worldGroup.add(cab);

    var whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.36, metalness: 0.06 });
    var offWhiteMat = new THREE.MeshStandardMaterial({ color: 0xe7ebf0, roughness: 0.44, metalness: 0.05 });
    var yellowMat = new THREE.MeshStandardMaterial({ color: 0xf7dc24, roughness: 0.32, metalness: 0.08 });
    var chromeMat = new THREE.MeshStandardMaterial({ color: 0xe6ecf2, roughness: 0.16, metalness: 0.92 });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.55, metalness: 0.25 });
    var chuteWallMat = new THREE.MeshStandardMaterial({ color: 0x3b2667, roughness: 0.52, metalness: 0.15 });
    var ledWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfffef0,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });

    // 4 Rubber Caster Feet
    [[-0.44, -0.42], [0.44, -0.42], [-0.44, 0.42], [0.44, 0.42]].forEach(function (pt) {
      var foot = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.04, 16), darkMat);
      foot.position.set(pt[0], 0.02, pt[1]);
      foot.castShadow = true;
      cab.add(foot);
    });

    // Lower Cabinet Shell (composed cleanly around the front-left drop chute well!)
    // Bottom foundation block (y = 0.04 to 0.42)
    var lowerBase = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.38, 1.00), whiteMat);
    lowerBase.position.set(0, 0.23, 0);
    lowerBase.castShadow = true;
    lowerBase.receiveShadow = true;
    cab.add(lowerBase);

    // Upper-lower right block (x: -0.07 to +0.52, y: 0.42 to 0.85, z: -0.50 to +0.50)
    var lowerRight = new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.43, 1.00), whiteMat);
    lowerRight.position.set(0.225, 0.635, 0);
    lowerRight.castShadow = true;
    lowerRight.receiveShadow = true;
    cab.add(lowerRight);

    // Upper-lower back-left block behind chute (x: -0.52 to -0.07, y: 0.42 to 0.85, z: -0.50 to +0.05)
    var lowerBackLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.43, 0.55), whiteMat);
    lowerBackLeft.position.set(-0.295, 0.635, -0.225);
    lowerBackLeft.castShadow = true;
    lowerBackLeft.receiveShadow = true;
    cab.add(lowerBackLeft);

    // Thin outer walls enclosing front & left of drop chute well (y: 0.42 to 0.85)
    var chuteOuterFront = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.43, 0.055), whiteMat);
    chuteOuterFront.position.set(-0.295, 0.635, 0.4725);
    chuteOuterFront.castShadow = true;
    cab.add(chuteOuterFront);

    var chuteOuterLeft = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.43, 0.45), whiteMat);
    chuteOuterLeft.position.set(-0.4925, 0.635, 0.275);
    chuteOuterLeft.castShadow = true;
    cab.add(chuteOuterLeft);

    // Purple-lined Chute Well Interior (x: -0.465 to -0.07, z: 0.05 to 0.445, y: 0.42 to 0.848)
    var chuteFloor = new THREE.Mesh(new THREE.BoxGeometry(0.395, 0.02, 0.395), chuteWallMat);
    chuteFloor.position.set(-0.268, 0.43, 0.248);
    chuteFloor.receiveShadow = true;
    cab.add(chuteFloor);

    // Chute inner walls for rich purple depth
    var cWallBack = new THREE.Mesh(new THREE.PlaneGeometry(0.395, 0.42), chuteWallMat);
    cWallBack.position.set(-0.268, 0.64, 0.052);
    cab.add(cWallBack);

    var cWallRight = new THREE.Mesh(new THREE.PlaneGeometry(0.395, 0.42), chuteWallMat);
    cWallRight.rotation.y = -Math.PI / 2;
    cWallRight.position.set(-0.072, 0.64, 0.248);
    cab.add(cWallRight);

    var cWallLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.395, 0.42), chuteWallMat);
    cWallLeft.rotation.y = Math.PI / 2;
    cWallLeft.position.set(-0.463, 0.64, 0.248);
    cab.add(cWallLeft);

    var cWallFront = new THREE.Mesh(new THREE.PlaneGeometry(0.395, 0.42), chuteWallMat);
    cWallFront.rotation.y = Math.PI;
    cWallFront.position.set(-0.268, 0.64, 0.443);
    cab.add(cWallFront);

    // Playfield Deck White Trim Top Surface
    var deckRight = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.012, 0.94), offWhiteMat);
    deckRight.position.set(0.205, 0.852, 0);
    deckRight.receiveShadow = true;
    cab.add(deckRight);

    var deckBackLeft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.51), offWhiteMat);
    deckBackLeft.position.set(-0.27, 0.852, -0.215);
    deckBackLeft.receiveShadow = true;
    cab.add(deckBackLeft);

    // Signature KingKong Yellow Horizontal Trim Band around y = 0.835
    var trimFront = new THREE.Mesh(new THREE.BoxGeometry(1.048, 0.036, 0.012), yellowMat);
    trimFront.position.set(0, 0.835, 0.502);
    var trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.036, 1.008), yellowMat);
    trimLeft.position.set(-0.522, 0.835, 0);
    var trimRight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.036, 1.008), yellowMat);
    trimRight.position.set(0.522, 0.835, 0);
    cab.add(trimFront, trimLeft, trimRight);

    // ---- FRONT-LEFT GLOWING RED NEON "PRIZE OUT" CHUTE DOOR (Photo 1!) ----
    var prizeOutGroup = new THREE.Group();
    prizeOutGroup.position.set(-0.245, 0.345, 0.504);

    // Glowing Red Neon Outer Bezel
    var neonRedMat = new THREE.MeshStandardMaterial({
      color: 0xff2244,
      emissive: 0xff1133,
      emissiveIntensity: 2.3,
      roughness: 0.2
    });
    var neonFrame = new THREE.Mesh(makeRoundedBoxGeometry(0.39, 0.38, 0.028, 0.055), neonRedMat);
    prizeOutGroup.add(neonFrame);

    // Inner Dark Recess + Yellow PRIZE OUT Door Panel
    var doorPlate = new THREE.Mesh(
      makeRoundedBoxGeometry(0.33, 0.32, 0.032, 0.042),
      new THREE.MeshStandardMaterial({
        map: this.textures.prizeOut,
        roughness: 0.32,
        emissive: 0x3a2800,
        emissiveIntensity: 0.25
      })
    );
    doorPlate.position.z = 0.008;
    prizeOutGroup.add(doorPlate);
    cab.add(prizeOutGroup);

    // ---- LEFT SIDE CIRCULAR "WELCOME" DECAL (Photo 1!) ----
    var welcomeDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.185, 36),
      new THREE.MeshStandardMaterial({
        map: this.textures.welcomeDecal,
        transparent: true,
        roughness: 0.38
      })
    );
    welcomeDisc.rotation.y = -Math.PI / 2;
    welcomeDisc.position.set(-0.524, 0.44, 0.04);
    cab.add(welcomeDisc);

    // ---- FRONT-RIGHT PROTRUDING CONTROL CONSOLE + RGB JOYSTICK ----
    var consoleGroup = new THREE.Group();
    consoleGroup.position.set(0.24, 0.725, 0.555);

    var consoleBody = new THREE.Mesh(makeRoundedBoxGeometry(0.40, 0.145, 0.14, 0.03), whiteMat);
    consoleBody.castShadow = true;
    consoleGroup.add(consoleBody);

    // Yellow front accent face on console
    var consoleFace = new THREE.Mesh(makeRoundedBoxGeometry(0.36, 0.088, 0.015, 0.018), yellowMat);
    consoleFace.position.set(0, -0.005, 0.068);
    consoleGroup.add(consoleFace);

    // Joystick Pivot (animates smoothly with claw swing!)
    this.joystickPivot = new THREE.Group();
    this.joystickPivot.position.set(-0.085, 0.072, 0.01);
    var joyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.012, 18), darkMat);
    var joyShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.068, 12), chromeMat);
    joyShaft.position.y = 0.036;
    this.joyBallMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
      roughness: 0.15
    });
    var joyBall = new THREE.Mesh(new THREE.SphereGeometry(0.025, 18, 16), this.joyBallMat);
    joyBall.position.y = 0.075;
    this.joystickPivot.add(joyBase, joyShaft, joyBall);
    consoleGroup.add(this.joystickPivot);

    // Glowing Arcade Push Button
    var btnBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.016, 20), chromeMat);
    btnBezel.position.set(0.072, 0.076, 0.012);
    this.arcadeBtnMat = new THREE.MeshStandardMaterial({
      color: 0xffd533,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.35,
      roughness: 0.2
    });
    this.arcadeBtnCap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.018, 20), this.arcadeBtnMat);
    this.arcadeBtnCap.position.set(0.072, 0.086, 0.012);
    consoleGroup.add(btnBezel, this.arcadeBtnCap);

    // Coin Slot on console right
    var coinPlate = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.014), chromeMat);
    coinPlate.position.set(0.155, -0.005, 0.07);
    var coinSlit = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.034, 0.018), darkMat);
    coinSlit.position.set(0.155, -0.005, 0.072);
    consoleGroup.add(coinPlate, coinSlit);
    cab.add(consoleGroup);

    // Lower Front-Right Service Door Accent (3 glowing red vertical slots like Photo 1)
    var servicePanel = new THREE.Mesh(makeRoundedBoxGeometry(0.32, 0.34, 0.018, 0.028), yellowMat);
    servicePanel.position.set(0.24, 0.345, 0.502);
    cab.add(servicePanel);
    [-0.06, 0, 0.06].forEach(function (ox) {
      var bar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.13, 0.012), neonRedMat);
      bar.position.set(0.24 + ox, 0.40, 0.512);
      cab.add(bar);
    });

    // ---- UPPER SHOWCASE FRAME POSTS (y = 0.85 to 1.88) ----
    [
      [-0.49, 0.47], [0.49, 0.47],
      [-0.49, -0.47], [0.49, -0.47]
    ].forEach(function (pt) {
      var post = new THREE.Mesh(new THREE.BoxGeometry(0.058, 1.03, 0.058), whiteMat);
      post.position.set(pt[0], 1.365, pt[1]);
      post.castShadow = true;
      post.receiveShadow = true;
      cab.add(post);
    });

    // Interior Back Wall with KingKong Arcade Boat & Mascot Artwork!
    var backWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 1.03, 0.032),
      [
        whiteMat, whiteMat, whiteMat, whiteMat,
        new THREE.MeshStandardMaterial({
          map: this.textures.backWall,
          roughness: 0.42,
          metalness: 0.02
        }),
        whiteMat
      ]
    );
    backWall.position.set(0, 1.365, -0.468);
    backWall.receiveShadow = true;
    cab.add(backWall);

    // ---- TOP CANOPY (KingKong Yellow Marquee + Dual White LED Ceiling Strips) ----
    // Grouped separately so top-down architectural view (Step 3 / Step 5) cuts away the roof cleanly!
    this.canopyGroup = new THREE.Group();
    var canopy = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.20, 1.02),
      [
        new THREE.MeshStandardMaterial({ map: this.textures.canopyBanner, roughness: 0.35 }),
        new THREE.MeshStandardMaterial({ map: this.textures.canopyBanner, roughness: 0.35 }),
        yellowMat,
        whiteMat,
        new THREE.MeshStandardMaterial({ map: this.textures.canopyBanner, roughness: 0.35 }),
        yellowMat
      ]
    );
    canopy.position.set(0, 1.98, 0);
    canopy.castShadow = true;
    this.canopyGroup.add(canopy);

    // Bright Glowing White LED Rim around top edge of canopy (Photo 1!)
    var topLedFront = new THREE.Mesh(new THREE.BoxGeometry(1.068, 0.022, 0.016), ledWhiteMat);
    topLedFront.position.set(0, 2.075, 0.506);
    var topLedLeft = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 1.028), ledWhiteMat);
    topLedLeft.position.set(-0.526, 2.075, 0);
    var topLedRight = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 1.028), ledWhiteMat);
    topLedRight.position.set(0.526, 2.075, 0);
    this.canopyGroup.add(topLedFront, topLedLeft, topLedRight);

    // Dual Realistic Ceiling LED Light Strips inside showcase (Photos 1 & 3!)
    [-0.18, 0.22].forEach(function (lz) {
      var stripHousing = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.012, 0.06), chromeMat);
      stripHousing.position.set(0, 1.874, lz);
      var stripGlow = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.008, 0.044), ledWhiteMat);
      stripGlow.position.set(0, 1.868, lz);
      this.canopyGroup.add(stripHousing, stripGlow);
    }, this);
    cab.add(this.canopyGroup);

    // ---- SCALABLE L-SHAPED CLEAR ACRYLIC CHUTE BARRIER ----
    this.barrierGroup = new THREE.Group();
    // Base rests cleanly at y = 0.98 (playfield filler top) with lower skirt anchoring into deck at y = 0.85
    this.acrylicMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.30,
      roughness: 0.08,
      metalness: 0.04,
      clearcoat: 1.0,
      depthWrite: false
    });
    this.barrierEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x059669,
      emissive: 0x059669,
      emissiveIntensity: 0.55,
      roughness: 0.25
    });

    // Fixed lower mounting skirt from deck (y=0.85) up to filler surface (y=0.98)
    var skirtR = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.13, 0.395), this.acrylicMat);
    skirtR.position.set(-0.07, 0.915, 0.248);
    var skirtB = new THREE.Mesh(new THREE.BoxGeometry(0.395, 0.13, 0.012), this.acrylicMat);
    skirtB.position.set(-0.268, 0.915, 0.052);
    this.barrierGroup.add(skirtR, skirtB);

    // Scalable upper wall (pivot at y = 0.98, unit height = 1.0 so scale.y = exact height above deck!)
    this.barrierWallScaler = new THREE.Group();
    this.barrierWallScaler.position.set(0, 0.98, 0);

    var wallR = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1.0, 0.395), this.acrylicMat);
    wallR.position.set(-0.07, 0.5, 0.248);
    var wallB = new THREE.Mesh(new THREE.BoxGeometry(0.395, 1.0, 0.012), this.acrylicMat);
    wallB.position.set(-0.268, 0.5, 0.052);
    this.barrierWallScaler.add(wallR, wallB);

    // Corner screw post (white nylon post like Photo 1)
    var cornerPost = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 1.0, 12), whiteMat);
    cornerPost.position.set(-0.07, 0.5, 0.052);
    this.barrierWallScaler.add(cornerPost);
    this.barrierGroup.add(this.barrierWallScaler);

    // Glowing Top Frosted Edge Bars (moves cleanly with barrier top so thickness stays crisp!)
    this.barrierTopEdge = new THREE.Group();
    var edgeR = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.010, 0.402), this.barrierEdgeMat);
    edgeR.position.set(-0.07, 0, 0.248);
    var edgeB = new THREE.Mesh(new THREE.BoxGeometry(0.402, 0.010, 0.016), this.barrierEdgeMat);
    edgeB.position.set(-0.268, 0, 0.052);
    this.barrierTopEdge.add(edgeR, edgeB);
    this.barrierGroup.add(this.barrierTopEdge);

    cab.add(this.barrierGroup);

    // ---- TOGGLEABLE SHOWCASE GLASS PANELS ----
    this.glassGroup = new THREE.Group();
    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeeff,
      transparent: true,
      opacity: 0.13,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    var glassEdgeMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.26,
      depthWrite: false
    });

    var gFront = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.01), this.glassMat);
    gFront.position.set(0, 1.365, 0.485);
    var gLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.01), this.glassMat);
    gLeft.rotation.y = Math.PI / 2;
    gLeft.position.set(-0.495, 1.365, 0);
    var gRight = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.01), this.glassMat);
    gRight.rotation.y = -Math.PI / 2;
    gRight.position.set(0.495, 1.365, 0);

    // Subtle glass specular reflection accent streaks
    var streak1 = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.96), glassEdgeMat);
    streak1.position.set(-0.34, 1.365, 0.487);
    streak1.rotation.z = -0.18;
    var streak2 = new THREE.Mesh(new THREE.PlaneGeometry(0.018, 0.96), glassEdgeMat);
    streak2.position.set(-0.27, 1.365, 0.487);
    streak2.rotation.z = -0.18;

    this.glassGroup.add(gFront, gLeft, gRight, streak1, streak2);
    cab.add(this.glassGroup);

    this._applyBarrierHeight();
  };

  // --------------------------------------------------------------------------
  // Overhead Dual Chrome Gantry & Articulated Gold JS Claw (Photos 2, 3, 4)
  // --------------------------------------------------------------------------
  CatcherScene.prototype._buildGantryAndClaw = function () {
    var chromeMat = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.14, metalness: 0.95 });
    var whiteBoxMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.34, metalness: 0.08 });
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xe3a51b, roughness: 0.24, metalness: 0.86 });
    var brightGoldMat = new THREE.MeshStandardMaterial({ color: 0xffc93c, roughness: 0.18, metalness: 0.90 });
    var darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.38, metalness: 0.65 });
    var wireMat = new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.62, metalness: 0.15 });
    var cordMat = new THREE.MeshStandardMaterial({ color: 0x3a404a, roughness: 0.55, metalness: 0.35 });

    // 1. Fixed Side Z-Axis Chrome Rails
    [-0.435, 0.435].forEach(function (rx) {
      var railZ = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.88, 14), chromeMat);
      railZ.rotation.x = Math.PI / 2;
      railZ.position.set(rx, 1.815, 0);
      this.cabinetGroup.add(railZ);
    }, this);

    // 2. Movable X-Axis Bridge (slides along Z)
    this.gantryBridge = new THREE.Group();
    this.gantryBridge.position.set(0, 0, this.clawState.gz);
    this.cabinetGroup.add(this.gantryBridge);

    // Dual parallel chrome X-rails (Photo 3!)
    [1.805, 1.765].forEach(function (ry) {
      var railX = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.87, 14), chromeMat);
      railX.rotation.z = Math.PI / 2;
      railX.position.set(0, ry, 0);
      this.gantryBridge.add(railX);
    }, this);

    // Side trolley brackets riding on Z-rails
    [-0.435, 0.435].forEach(function (sx) {
      var bracket = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.09, 0.12), whiteBoxMat);
      bracket.position.set(sx, 1.79, 0);
      this.gantryBridge.add(bracket);
    }, this);

    // 3. White Carriage Motor Box with KingKong Mascot Yellow Sticker (Photos 3 & 4!)
    this.gantryCarriage = new THREE.Group();
    this.gantryCarriage.position.set(this.clawState.gx, 1.745, 0);
    this.gantryBridge.add(this.gantryCarriage);

    var carriageBox = new THREE.Mesh(makeRoundedBoxGeometry(0.185, 0.165, 0.16, 0.018), whiteBoxMat);
    carriageBox.castShadow = true;
    this.gantryCarriage.add(carriageBox);

    // Yellow KingKong Sticker on Front (+Z) & Back (-Z)
    var stickerMat = new THREE.MeshStandardMaterial({
      map: this.textures.carriageSticker,
      roughness: 0.35
    });
    var stickerFront = new THREE.Mesh(new THREE.PlaneGeometry(0.152, 0.136), stickerMat);
    stickerFront.position.set(0, 0, 0.082);
    this.gantryCarriage.add(stickerFront);

    // Realistic Under-Carriage Stopper Bracket + Helical Chrome Compression Coil Spring (Photo 4!)
    var mountPlate = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.008, 0.044), darkMetalMat);
    mountPlate.position.set(0, -0.086, 0);
    this.gantryCarriage.add(mountPlate);

    var mountCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.012, 16), chromeMat);
    mountCollar.position.set(0, -0.094, 0);
    this.gantryCarriage.add(mountCollar);

    // True 3D Helical Chrome Compression Spring (7 coils)
    var springPts = [];
    var sTurns = 7;
    var sSteps = 72;
    for (var si = 0; si <= sSteps; si++) {
      var su = si / sSteps;
      var sang = su * sTurns * Math.PI * 2;
      springPts.push(new THREE.Vector3(
        Math.cos(sang) * 0.0125,
        -0.096 - su * 0.036,
        Math.sin(sang) * 0.0125
      ));
    }
    var springGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 72, 0.0021, 7, false);
    var springCoilMesh = new THREE.Mesh(springGeo, chromeMat);
    this.gantryCarriage.add(springCoilMesh);

    // 4. Unified Pendulum Pivot at Spring Exit (cord + claw swing together collinearly — zero gap!)
    this.pendulumPivot = new THREE.Group();
    this.pendulumPivot.position.set(0, -0.100, 0);
    this.gantryCarriage.add(this.pendulumPivot);

    // Braided dark steel winch drop cord (scales cleanly inside pendulumPivot)
    this.cordMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.0026, 0.0026, 1.0, 10), cordMat);
    this.pendulumPivot.add(this.cordMesh);

    // 5. Dynamic Coiled Black Spiral Wire (Photo 2 & 4!)
    this.spiralWireMat = wireMat;
    this.spiralWireMesh = new THREE.Mesh(new THREE.BufferGeometry(), wireMat);
    this.gantryCarriage.add(this.spiralWireMesh);

    // 6. Articulated Gold JS Claw Assembly (child of pendulumPivot so cord & shackle always align!)
    this.clawPivot = new THREE.Group();
    this.pendulumPivot.add(this.clawPivot);

    // Stainless Steel Top Eyelet Shackle + Hex Washer seated flush into top cap (Photo 4!)
    var shackleNut = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.008, 6), chromeMat);
    shackleNut.position.y = -0.002;
    var shackleRing = new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.0024, 10, 18), chromeMat);
    shackleRing.position.y = 0.005;
    var topWasher = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.027, 0.006, 20), chromeMat);
    topWasher.position.y = -0.006;
    this.clawPivot.add(shackleNut, shackleRing, topWasher);

    // Top mounting cap
    var topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.018, 20), darkMetalMat);
    topCap.position.y = -0.016;
    this.clawPivot.add(topCap);

    // Upper Anodized Gold Coil Housing
    var upperCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.064, 24), goldMat);
    upperCoil.position.y = -0.052;
    upperCoil.castShadow = true;
    this.clawPivot.add(upperCoil);

    // Dark cooling vents on upper coil (Photo 2!)
    for (var v = 0; v < 4; v++) {
      var va = (v * Math.PI) / 2 + Math.PI / 4;
      var vent = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.036, 0.008), darkMetalMat);
      vent.position.set(Math.sin(va) * 0.036, -0.050, Math.cos(va) * 0.036);
      vent.rotation.y = va;
      this.clawPivot.add(vent);
    }

    // Upper Bright Gold Clamp Ring
    var ringTop = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.013, 24), brightGoldMat);
    ringTop.position.y = -0.089;
    this.clawPivot.add(ringTop);

    // Iconic Glossy Black "JS" Middle Band (Photo 2 & 4!)
    var jsBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.041, 0.041, 0.042, 28, 1, true),
      new THREE.MeshStandardMaterial({
        map: this.textures.jsBand,
        roughness: 0.16,
        metalness: 0.45
      })
    );
    jsBand.position.y = -0.116;
    this.clawPivot.add(jsBand);

    // Lower Bright Gold Clamp Ring
    var ringBot = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.013, 24), brightGoldMat);
    ringBot.position.y = -0.143;
    this.clawPivot.add(ringBot);

    // Lower Gold Cylinder Base
    var lowerCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.035, 0.028, 22), goldMat);
    lowerCoil.position.y = -0.162;
    this.clawPivot.add(lowerCoil);

    // Moving Chrome Plunger Rod + Black Triangular Spreader Hub
    this.clawPlunger = new THREE.Group();
    this.clawPlunger.position.y = -0.195;
    var plungerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.055, 16), chromeMat);
    plungerRod.position.y = 0.018;
    var hubPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.032, 0.014, 6), darkMetalMat);
    hubPlate.position.y = -0.012;
    var hubGoldCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.016, 6), goldMat);
    hubGoldCap.position.y = -0.024;
    this.clawPlunger.add(plungerRod, hubPlate, hubGoldCap);
    this.clawPivot.add(this.clawPlunger);

    // 3 Articulated Gold Mechanical Prongs + Swappable Black/White Rubber Tip Sleeves!
    this.prongPivots = [];
    this.sleeveMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e24,
      roughness: 0.78,
      metalness: 0.04
    });

    for (var p = 0; p < 3; p++) {
      var ang = (p * Math.PI * 2) / 3 + Math.PI / 6;
      var prongMount = new THREE.Group();
      prongMount.rotation.y = ang;
      this.clawPivot.add(prongMount);

      // Black upper slotted linkage strut from mid-ring
      var strut = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.055, 0.010), darkMetalMat);
      strut.position.set(0.042, -0.145, 0);
      prongMount.add(strut);

      // Gold hinge bracket
      var hinge = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.042, 0.012), goldMat);
      hinge.position.set(0.043, -0.188, 0);
      prongMount.add(hinge);

      // Articulated Prong Arm pivoting from hub level
      var armPivot = new THREE.Group();
      armPivot.position.set(0.040, -0.202, 0);

      // Upper outward gold tine segment
      var seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.072, 10), brightGoldMat);
      seg1.position.set(0.028, -0.022, 0);
      seg1.rotation.z = 0.92;
      seg1.castShadow = true;
      armPivot.add(seg1);

      // Elbow joint sphere
      var elbow = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 10, 8), brightGoldMat);
      elbow.position.set(0.055, -0.044, 0);
      armPivot.add(elbow);

      // Lower inward-curving gold finger
      var seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0050, 0.0046, 0.078, 10), brightGoldMat);
      seg2.position.set(0.049, -0.081, 0);
      seg2.rotation.z = -0.16;
      seg2.castShadow = true;
      armPivot.add(seg2);

      // Swappable Tapered Rubber Tip Sleeve (Photo 2 Black / Photo 4 White!)
      var sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0108, 0.042, 12), this.sleeveMat);
      sleeve.position.set(0.043, -0.118, 0);
      sleeve.rotation.z = -0.16;
      sleeve.castShadow = true;
      armPivot.add(sleeve);

      var sleeveTip = new THREE.Mesh(new THREE.SphereGeometry(0.0108, 12, 10), this.sleeveMat);
      sleeveTip.position.set(0.040, -0.138, 0);
      armPivot.add(sleeveTip);

      prongMount.add(armPivot);
      this.prongPivots.push(armPivot);
    }

    this._updateClawVisuals();
  };

  CatcherScene.prototype._updateSpiralWire = function (cordLen, swingX, swingZ) {
    // Graceful looping black spiral wire from carriage left side to upper claw coil
    var p0 = new THREE.Vector3(-0.088, -0.02, 0.0);
    var armLen = cordLen + 0.046;
    var swingOffX = Math.sin(swingZ) * armLen;
    var swingOffZ = -Math.sin(swingX) * armLen;
    var endY = -0.100 - Math.cos(swingZ) * armLen;
    var p3 = new THREE.Vector3(-0.036 + swingOffX, endY, swingOffZ);

    var midY = (p0.y + p3.y) * 0.5 - 0.06;
    var bowOut = -0.145 - clamp(cordLen * 0.14, 0, 0.05);
    var p1 = new THREE.Vector3(bowOut, p0.y - 0.08, 0.025);
    var p2 = new THREE.Vector3(bowOut * 0.92 + swingOffX * 0.5, midY, 0.03 + swingOffZ * 0.5);

    var curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    var pts = curve.getPoints(36);

    // Add helical coil ripples along the curve!
    var coiledPts = [];
    var turns = 15;
    var coilR = 0.0095;
    for (var i = 0; i < pts.length; i++) {
      var u = i / (pts.length - 1);
      var fade = Math.sin(u * Math.PI);
      var theta = u * turns * Math.PI * 2;
      var pt = pts[i].clone();
      pt.x += Math.cos(theta) * coilR * fade;
      pt.z += Math.sin(theta) * coilR * fade;
      coiledPts.push(pt);
    }
    var coilCurve = new THREE.CatmullRomCurve3(coiledPts);
    var newGeo = new THREE.TubeGeometry(coilCurve, 56, 0.0046, 6, false);
    if (this.spiralWireMesh.geometry) this.spiralWireMesh.geometry.dispose();
    this.spiralWireMesh.geometry = newGeo;
  };

  CatcherScene.prototype._updateClawVisuals = function () {
    var st = this.clawState;
    this.gantryBridge.position.z = st.gz;
    this.gantryCarriage.position.x = st.gx;

    // Pendulum swings cleanly from spring exit (cord & shackle stay 100% collinear!)
    var len = Math.max(0.032, st.cordLen);
    this.pendulumPivot.rotation.set(st.swingX, 0, st.swingZ);

    // Braided steel cord connects spring center down to claw shackle
    this.cordMesh.scale.set(1, len, 1);
    this.cordMesh.position.set(0, -len * 0.5, 0);

    // Claw assembly sits cleanly at bottom of braided cord
    this.clawPivot.position.set(0, -len, 0);
    this.clawPivot.rotation.set(0, 0, 0);

    // Plunger & 3 prongs open/close articulation
    var open = clamp(st.open, 0, 1);
    this.clawPlunger.position.y = lerp(-0.188, -0.214, open);
    var prongAngle = lerp(-0.22, 0.52, open);
    for (var i = 0; i < this.prongPivots.length; i++) {
      this.prongPivots[i].rotation.z = prongAngle;
    }

    this._updateSpiralWire(len, st.swingX, st.swingZ);
  };

  CatcherScene.prototype.getClawTipWorldPos = function (targetVec) {
    var v = targetVec || new THREE.Vector3();
    // Center of prong grip cavity in claw local space is (0, -0.275, 0)
    v.set(0, -0.275, 0);
    this.clawPivot.updateMatrixWorld(true);
    this.clawPivot.localToWorld(v);
    return v;
  };

  // --------------------------------------------------------------------------
  // Display Groups: Filler Boxes, 7-Step Plush Layers, A/B/C, Snack Preset
  // --------------------------------------------------------------------------
  CatcherScene.prototype._buildDisplayGroups = function () {
    this.displayRoot = new THREE.Group();
    this.cabinetGroup.add(this.displayRoot);

    var foamMat = new THREE.MeshStandardMaterial({ color: 0xf0f3f7, roughness: 0.72, metalness: 0.02 });
    var boxMat = new THREE.MeshStandardMaterial({ map: this.textures.cardboard, roughness: 0.84, metalness: 0.02 });

    // --- Built-in Default Machine Deck (L-shaped white bed y = 0.858 to 0.98 — always present on machine!) ---
    this.defaultDeckGroup = new THREE.Group();
    var foamRight = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.122, 0.85), foamMat);
    foamRight.position.set(0.195, 0.919, 0.0);
    foamRight.receiveShadow = true;
    foamRight.castShadow = true;
    var foamBack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.122, 0.46), foamMat);
    foamBack.position.set(-0.255, 0.919, -0.195);
    foamBack.receiveShadow = true;
    foamBack.castShadow = true;
    this.defaultDeckGroup.add(foamRight, foamBack);
    this.displayRoot.add(this.defaultDeckGroup);

    // --- Step 2: Cardboard Filler Box ON TOP of default deck (back-center zone to save plush stock — hidden once plushies cover it!) ---
    this.fillerPlushGroup = new THREE.Group();
    var riserBoxW = 0.36, riserBoxH = 0.135, riserBoxD = 0.26;
    var riserBoxX = 0.06, riserBoxZ = -0.28;
    var riserBox = new THREE.Mesh(new THREE.BoxGeometry(riserBoxW, riserBoxH, riserBoxD), boxMat);
    riserBox.position.set(riserBoxX, 0.98 + riserBoxH / 2, riserBoxZ);
    riserBox.castShadow = true;
    riserBox.receiveShadow = true;

    // Subtle realistic packing tape seam across top of cardboard filler box
    var tapeMat = new THREE.MeshStandardMaterial({ color: 0xdec49b, roughness: 0.45, metalness: 0.04 });
    var topTape = new THREE.Mesh(new THREE.BoxGeometry(riserBoxW + 0.004, 0.003, 0.042), tapeMat);
    topTape.position.set(riserBoxX, 0.98 + riserBoxH + 0.001, riserBoxZ);
    var sideTapeL = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.048, 0.042), tapeMat);
    sideTapeL.position.set(riserBoxX - riserBoxW / 2 - 0.001, 0.98 + riserBoxH - 0.024, riserBoxZ);
    var sideTapeR = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.048, 0.042), tapeMat);
    sideTapeR.position.set(riserBoxX + riserBoxW / 2 + 0.001, 0.98 + riserBoxH - 0.024, riserBoxZ);

    this.fillerPlushGroup.add(riserBox, topTape, sideTapeL, sideTapeR);
    this.displayRoot.add(this.fillerPlushGroup);

    // --- Cardboard Filler Boxes for Snack Mode (Photo 4!) ---
    this.fillerSnackGroup = new THREE.Group();
    var cbox1 = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.15, 0.44), boxMat);
    cbox1.position.set(0.19, 0.933, 0.19);
    cbox1.castShadow = true; cbox1.receiveShadow = true;
    var cbox2 = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.19, 0.41), boxMat);
    cbox2.position.set(0.19, 0.953, -0.22);
    cbox2.castShadow = true; cbox2.receiveShadow = true;
    var cbox3 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.42), boxMat);
    cbox3.position.set(-0.25, 0.938, -0.21);
    cbox3.castShadow = true; cbox3.receiveShadow = true;
    this.fillerSnackGroup.add(cbox1, cbox2, cbox3);
    this.fillerSnackGroup.visible = false;
    this.displayRoot.add(this.fillerSnackGroup);

    // --- Step 3: Base Layer Face-Up Plushies (tightly packed across ENTIRE deck, including underneath the L-corridor!) ---
    // Cardboard box bounds: x: -0.12..+0.24, z: -0.41..-0.15, top y = 1.115
    this.baseLayerGroup = new THREE.Group();
    var baseLowerCoords = [
      // Right apron (full 3 columns including under right leg of L-corridor)
      [0.05, 0.34], [0.21, 0.34], [0.37, 0.34],
      [0.05, 0.19], [0.21, 0.19], [0.37, 0.19],
      [0.05, 0.04], [0.21, 0.04], [0.37, 0.04],
      // Strip directly under back leg of L-corridor (cleanly in front of box wall z = -0.15)
      [-0.36, -0.07], [-0.22, -0.07], [-0.08, -0.07], [0.07, -0.07], [0.22, -0.07],
      // Right strip beside box (x = 0.37)
      [0.37, -0.10], [0.37, -0.24], [0.37, -0.37],
      // Back-left area behind L-corridor & beside box
      [-0.24, -0.22], [-0.36, -0.22],
      [-0.24, -0.35], [-0.36, -0.35]
    ];
    baseLowerCoords.forEach(function (pt, idx) {
      var p = createKawaiiPlush(this.plushGeos, idx, 0.92);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = ((idx % 3) - 1) * 0.08;
      p.position.set(pt[0], 1.015, pt[1]);
      this.baseLayerGroup.add(p);
    }, this);

    // Tightly packed 3x2 face-up plush layer covering the cardboard box top (y = 1.148, z <= -0.21)
    var baseOnBoxCoords = [
      [-0.07, -0.22], [0.06, -0.22], [0.19, -0.22],
      [-0.07, -0.35], [0.06, -0.35], [0.19, -0.35]
    ];
    baseOnBoxCoords.forEach(function (pt, idx) {
      var p = createKawaiiPlush(this.plushGeos, idx + 2, 0.92);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = ((idx % 3) - 1) * 0.06;
      p.position.set(pt[0], 1.148, pt[1]);
      this.baseLayerGroup.add(p);
    }, this);
    this.displayRoot.add(this.baseLayerGroup);

    // --- Step 4: Perimeter Layers Facing Outward Toward Player (+Z) — keeping the L-shaped chute corridor 100% CLEAR! ---
    this.perimeterGroup = new THREE.Group();
    var perimSpecs = [
      // Front-right edge (strictly outside L-corridor: x >= 0.24)
      { x: 0.24, y: 1.07, z: 0.34, ry: 0.06, rx: -0.12, pal: 0 },
      { x: 0.37, y: 1.07, z: 0.34, ry: -0.12, rx: -0.10, pal: 1 },
      // Right glass wall & second column outside L-corridor
      { x: 0.24, y: 1.07, z: 0.18, ry: 0.12, rx: -0.12, pal: 4 },
      { x: 0.24, y: 1.08, z: 0.02, ry: 0.10, rx: -0.12, pal: 1 },
      { x: 0.37, y: 1.08, z: 0.18, ry: 0.42, rx: -0.10, pal: 2 },
      { x: 0.37, y: 1.09, z: 0.01, ry: 0.35, rx: -0.12, pal: 3 },
      { x: 0.37, y: 1.11, z: -0.16, ry: 0.25, rx: -0.12, pal: 4 },
      { x: 0.36, y: 1.12, z: -0.32, ry: 0.20, rx: -0.12, pal: 0 },
      // Back row strictly BEHIND the empty L-corridor (z <= -0.21)
      { x: 0.23, y: 1.14, z: -0.19, ry: 0.10, rx: -0.12, pal: 2 },
      { x: 0.08, y: 1.16, z: -0.20, ry: -0.04, rx: -0.12, pal: 0 },
      { x: -0.08, y: 1.16, z: -0.20, ry: -0.08, rx: -0.12, pal: 3 },
      { x: -0.23, y: 1.08, z: -0.22, ry: 0.20, rx: -0.10, pal: 1 },
      { x: -0.36, y: 1.08, z: -0.22, ry: 0.34, rx: -0.10, pal: 3 },
      // Rear wall row facing player
      { x: 0.21, y: 1.21, z: -0.35, ry: 0.05, rx: -0.10, pal: 1 },
      { x: 0.06, y: 1.21, z: -0.35, ry: 0.0, rx: -0.10, pal: 0 },
      { x: -0.09, y: 1.21, z: -0.35, ry: -0.08, rx: -0.10, pal: 2 },
      { x: -0.23, y: 1.09, z: -0.35, ry: 0.12, rx: -0.10, pal: 4 },
      { x: -0.36, y: 1.09, z: -0.35, ry: 0.20, rx: -0.10, pal: 0 }
    ];
    perimSpecs.forEach(function (sp) {
      var p = createKawaiiPlush(this.plushGeos, sp.pal, 1.0);
      p.position.set(sp.x, sp.y, sp.z);
      p.rotation.set(sp.rx, sp.ry, 0);
      this.perimeterGroup.add(p);
    }, this);
    this.displayRoot.add(this.perimeterGroup);

    // --- Step 5: ONLY 3 Key Plushies at Points A, B, C inside the otherwise EMPTY L-shaped toss zone! ---
    this.chuteEdgeGroup = new THREE.Group();
    this.plushA = createKawaiiPlush(this.plushGeos, 0, 1.00);
    this.plushB = createKawaiiPlush(this.plushGeos, 1, 1.00);
    this.plushC = createKawaiiPlush(this.plushGeos, 2, 1.00);

    this.plushA.rotation.set(-0.12, -0.16, 0);
    this.plushB.rotation.set(-0.12, -0.32, 0);
    this.plushC.rotation.set(-0.12, 0.10, 0);

    this.chuteEdgeGroup.add(this.plushA, this.plushB, this.plushC);
    this.displayRoot.add(this.chuteEdgeGroup);

    // --- Step 7: Elevated Back-Right Corner Slope Display (strictly outside L-corridor!) ---
    this.cornerSlopeGroup = new THREE.Group();
    var slopeSpecs = [
      // Tier 2 mid-slope (kept cleanly outside empty L-zone: x >= 0.20 or z <= -0.22)
      { x: -0.08, y: 1.22, z: -0.24, ry: -0.12, rx: -0.14, pal: 4 },
      { x: 0.06, y: 1.24, z: -0.23, ry: -0.10, rx: -0.16, pal: 3 },
      { x: 0.22, y: 1.25, z: -0.21, ry: -0.25, rx: -0.16, pal: 1 },
      { x: 0.25, y: 1.18, z: -0.04, ry: -0.22, rx: -0.18, pal: 0 },
      { x: 0.36, y: 1.24, z: -0.09, ry: -0.35, rx: -0.18, pal: 2 },
      // Tier 3 back-right crown
      { x: 0.36, y: 1.33, z: -0.26, ry: -0.40, rx: -0.15, pal: 0 },
      { x: 0.22, y: 1.36, z: -0.34, ry: -0.20, rx: -0.14, pal: 4 },
      { x: 0.36, y: 1.41, z: -0.34, ry: -0.42, rx: -0.12, pal: 1 }
    ];
    slopeSpecs.forEach(function (sp) {
      var p = createKawaiiPlush(this.plushGeos, sp.pal, 1.0);
      p.position.set(sp.x, sp.y, sp.z);
      p.rotation.set(sp.rx, sp.ry, 0);
      this.cornerSlopeGroup.add(p);
    }, this);
    this.displayRoot.add(this.cornerSlopeGroup);

    // --- Snack Display Group (for Tab 3 Snack Preset, Photo 4!) ---
    this.snackPileGroup = new THREE.Group();
    var snackSpecs = [
      { x: 0.05, y: 1.01, z: 0.26, rx: -0.45, ry: 0.2, rz: 0.15, v: 0 },
      { x: 0.22, y: 1.02, z: 0.28, rx: -0.35, ry: -0.2, rz: -0.1, v: 1 },
      { x: 0.36, y: 1.03, z: 0.20, rx: -0.30, ry: -0.5, rz: 0.12, v: 2 },
      { x: 0.12, y: 1.04, z: 0.04, rx: -0.50, ry: 0.1, rz: -0.2, v: 3 },
      { x: 0.28, y: 1.06, z: 0.02, rx: -0.40, ry: -0.3, rz: 0.18, v: 0 },
      { x: 0.36, y: 1.08, z: -0.15, rx: -0.25, ry: -0.4, rz: -0.1, v: 1 },
      { x: 0.18, y: 1.09, z: -0.20, rx: -0.35, ry: 0.1, rz: 0.15, v: 2 },
      { x: -0.02, y: 1.06, z: -0.16, rx: -0.48, ry: 0.25, rz: -0.12, v: 3 },
      { x: -0.22, y: 1.04, z: -0.14, rx: -0.42, ry: 0.15, rz: 0.18, v: 0 },
      { x: -0.34, y: 1.05, z: -0.26, rx: -0.30, ry: 0.4, rz: -0.1, v: 1 },
      { x: -0.15, y: 1.08, z: -0.32, rx: -0.25, ry: 0.05, rz: 0.08, v: 2 },
      { x: 0.08, y: 1.13, z: -0.31, rx: -0.22, ry: -0.15, rz: -0.08, v: 3 },
      { x: 0.27, y: 1.18, z: -0.30, rx: -0.22, ry: -0.35, rz: 0.1, v: 0 },
      { x: 0.34, y: 1.24, z: -0.24, rx: -0.35, ry: -0.5, rz: -0.15, v: 1 }
    ];
    snackSpecs.forEach(function (sp) {
      var bag = createSnackBag(this.textures.snacks, sp.v, 1.02);
      bag.position.set(sp.x, sp.y, sp.z);
      bag.rotation.set(sp.rx, sp.ry, sp.rz);
      this.snackPileGroup.add(bag);
    }, this);
    this.snackPileGroup.visible = false;
    this.displayRoot.add(this.snackPileGroup);

    // --- Hero Active Prize (animated in Tab 1 & Tab 3 Test Drop!) ---
    this.activePrizeAnchor = new THREE.Group();
    this.heroPlush = createKawaiiPlush(this.plushGeos, 0, 1.05);
    this.heroSnack = createSnackBag(this.textures.snacks, 0, 1.04);
    this.heroSnack.visible = false;
    this.activePrizeAnchor.add(this.heroPlush, this.heroSnack);
    this.heroRestPos = new THREE.Vector3(0.14, 1.08, 0.14);
    this.activePrizeAnchor.position.copy(this.heroRestPos);
    this.cabinetGroup.add(this.activePrizeAnchor);

    // Apply initial chute gap positions
    this._applyChuteGap();

    // =========================================================================
    // TAB 02 EXTRA GOODS SHOWCASE GROUPS (Snack · Drink · Box · Big Bag)
    // =========================================================================

    // --- 1. SNACK ("Tung hết vào máy" — abundant loose mound sloping to back-right!) ---
    this.goodsSnackGroup = new THREE.Group();
    var looseSnackSpecs = [
      // Base layer tossed around L-deck (chute x<-0.07, z>0.05 stays clear!)
      { x: 0.04, y: 0.99, z: 0.32, rx: -1.10, ry: 0.35, rz: 0.25, v: 0 },
      { x: 0.19, y: 0.99, z: 0.34, rx: -0.95, ry: -0.25, rz: -0.18, v: 1 },
      { x: 0.34, y: 1.00, z: 0.32, rx: -0.70, ry: -0.45, rz: 0.22, v: 2 },
      { x: 0.05, y: 1.00, z: 0.16, rx: -1.25, ry: 0.60, rz: -0.30, v: 3 },
      { x: 0.21, y: 1.01, z: 0.16, rx: -0.85, ry: -0.15, rz: 0.35, v: 0 },
      { x: 0.35, y: 1.02, z: 0.14, rx: -0.55, ry: -0.60, rz: -0.22, v: 1 },
      { x: 0.04, y: 1.01, z: -0.02, rx: -1.05, ry: 0.20, rz: 0.40, v: 2 },
      { x: 0.21, y: 1.03, z: -0.04, rx: -0.75, ry: -0.35, rz: -0.25, v: 3 },
      { x: 0.36, y: 1.04, z: -0.04, rx: -0.42, ry: -0.50, rz: 0.15, v: 0 },
      // Behind chute (z <= -0.04)
      { x: -0.35, y: 0.99, z: -0.06, rx: -1.15, ry: 0.45, rz: -0.20, v: 1 },
      { x: -0.18, y: 1.00, z: -0.06, rx: -0.95, ry: -0.30, rz: 0.28, v: 2 },
      { x: -0.34, y: 1.02, z: -0.22, rx: -0.65, ry: 0.25, rz: 0.18, v: 3 },
      { x: -0.16, y: 1.03, z: -0.24, rx: -0.58, ry: -0.18, rz: -0.32, v: 0 },
      { x: 0.04, y: 1.05, z: -0.24, rx: -0.52, ry: 0.15, rz: 0.22, v: 1 },
      { x: 0.22, y: 1.07, z: -0.24, rx: -0.45, ry: -0.25, rz: -0.15, v: 2 },
      { x: 0.36, y: 1.08, z: -0.24, rx: -0.35, ry: -0.40, rz: 0.20, v: 3 },
      { x: -0.28, y: 1.06, z: -0.35, rx: -0.28, ry: 0.15, rz: -0.12, v: 0 },
      { x: -0.08, y: 1.08, z: -0.36, rx: -0.22, ry: -0.08, rz: 0.14, v: 1 },
      { x: 0.12, y: 1.11, z: -0.36, rx: -0.20, ry: 0.10, rz: -0.10, v: 2 },
      { x: 0.31, y: 1.14, z: -0.36, rx: -0.18, ry: -0.30, rz: 0.12, v: 3 },
      // Tier 2 tossed loosely on top sloping up toward back-right!
      { x: 0.14, y: 1.11, z: 0.24, rx: -0.92, ry: 0.42, rz: -0.38, v: 2 },
      { x: 0.30, y: 1.13, z: 0.22, rx: -0.78, ry: -0.55, rz: 0.30, v: 3 },
      { x: 0.12, y: 1.14, z: 0.04, rx: -0.88, ry: -0.28, rz: 0.45, v: 1 },
      { x: 0.28, y: 1.17, z: 0.04, rx: -0.64, ry: 0.35, rz: -0.28, v: 0 },
      { x: -0.22, y: 1.13, z: -0.16, rx: -0.82, ry: 0.50, rz: -0.25, v: 3 },
      { x: -0.02, y: 1.16, z: -0.15, rx: -0.74, ry: -0.40, rz: 0.32, v: 2 },
      { x: 0.18, y: 1.21, z: -0.14, rx: -0.58, ry: 0.18, rz: -0.24, v: 1 },
      { x: 0.34, y: 1.24, z: -0.12, rx: -0.48, ry: -0.45, rz: 0.26, v: 0 },
      // Tier 3 abundant back-right peak
      { x: 0.06, y: 1.26, z: -0.28, rx: -0.52, ry: 0.22, rz: -0.30, v: 0 },
      { x: 0.22, y: 1.31, z: -0.26, rx: -0.45, ry: -0.32, rz: 0.24, v: 3 },
      { x: 0.34, y: 1.35, z: -0.26, rx: -0.38, ry: -0.52, rz: -0.18, v: 2 },
      { x: 0.28, y: 1.40, z: -0.33, rx: -0.28, ry: -0.25, rz: 0.20, v: 1 }
    ];
    looseSnackSpecs.forEach(function (sp) {
      var bag = createSnackBag(this.textures.snacks, sp.v, 0.96);
      bag.position.set(sp.x, sp.y, sp.z);
      bag.rotation.set(sp.rx, sp.ry, sp.rz);
      this.goodsSnackGroup.add(bag);
    }, this);
    this.goodsSnackGroup.visible = false;
    this.displayRoot.add(this.goodsSnackGroup);

    // --- 2. DRINKS & TUBES ("Để nằm xuống & Bắt buộc chặn ở phía sau!") ---
    this.goodsDrinkGroup = new THREE.Group();
    // Stacked horizontal PET bottles & canister tubes (caps/lids pointing +Z toward player!)
    var drinkColsRight = [0.02, 0.095, 0.17, 0.245, 0.32, 0.395];
    // Row 1 (front-right horizontal stack, 3 tiers high)
    for (var dtier = 0; dtier < 3; dtier++) {
      var tierY = 1.012 + dtier * 0.064;
      for (var dc = 0; dc < drinkColsRight.length - (dtier === 2 ? 1 : 0); dc++) {
        var bx = drinkColsRight[dc] + (dtier % 2) * 0.026;
        if (bx > 0.41) continue;
        var bottle = createDrinkBottle(this.textures.drinks, (dc + dtier) % 3, 1.0);
        bottle.rotation.x = Math.PI / 2; // Laid flat horizontally, cap facing front glass!
        bottle.position.set(bx, tierY, 0.16);
        this.goodsDrinkGroup.add(bottle);
      }
    }
    // Row 2 (mid-right horizontal stack directly behind Row 1, resting against rear backstop!)
    for (var dtier2 = 0; dtier2 < 3; dtier2++) {
      var tierY2 = 1.012 + dtier2 * 0.064;
      for (var dc2 = 0; dc2 < drinkColsRight.length; dc2++) {
        var bx2 = drinkColsRight[dc2];
        var bottle2 = createDrinkBottle(this.textures.drinks, (dc2 + dtier2 + 1) % 3, 1.0);
        bottle2.rotation.x = Math.PI / 2;
        bottle2.position.set(bx2, tierY2, -0.07);
        this.goodsDrinkGroup.add(bottle2);
      }
    }
    // Horizontal stack behind drop chute (x: -0.40..-0.10, z: -0.18..0.02)
    var drinkColsLeft = [-0.39, -0.315, -0.24, -0.165, -0.09];
    for (var ltier = 0; ltier < 2; ltier++) {
      for (var lc = 0; lc < drinkColsLeft.length; lc++) {
        var bL = createDrinkBottle(this.textures.drinks, (lc + ltier) % 2, 1.0);
        bL.rotation.x = Math.PI / 2;
        bL.position.set(drinkColsLeft[lc] + (ltier % 2) * 0.02, 1.012 + ltier * 0.064, -0.18);
        this.goodsDrinkGroup.add(bL);
      }
    }
    // Top playable horizontal bottles lying flat across upper surface (slight natural angles, still horizontal!)
    var topFlatDrinks = [
      { x: 0.09, y: 1.21, z: 0.22, rx: Math.PI / 2, ry: 0.22, rz: 0.15, v: 0 },
      { x: 0.24, y: 1.22, z: 0.18, rx: Math.PI / 2, ry: -0.30, rz: -0.12, v: 1 },
      { x: 0.16, y: 1.22, z: -0.02, rx: Math.PI / 2, ry: 0.38, rz: 0.08, v: 2 },
      { x: 0.34, y: 1.22, z: 0.02, rx: Math.PI / 2, ry: -0.15, rz: 0.25, v: 0 },
      { x: -0.24, y: 1.15, z: -0.12, rx: Math.PI / 2, ry: 0.18, rz: -0.10, v: 2 }
    ];
    topFlatDrinks.forEach(function (sp) {
      var bTop = createDrinkBottle(this.textures.drinks, sp.v, 1.0);
      bTop.position.set(sp.x, sp.y, sp.z);
      bTop.rotation.set(sp.rx, sp.ry, sp.rz);
      this.goodsDrinkGroup.add(bTop);
    }, this);
    this.goodsDrinkGroup.visible = false;
    this.displayRoot.add(this.goodsDrinkGroup);

    // Rear Stopper / Backstop Group for Drinks (Clearly visible back-wall retainer + upright blocking row!)
    this.drinkBackstopGroup = new THREE.Group();
    var stopperPanelMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.48,
      metalness: 0.05
    });
    var stopperAccentMat = new THREE.MeshStandardMaterial({
      color: 0xe63b1e,
      emissive: 0xe63b1e,
      emissiveIntensity: 0.35,
      roughness: 0.25
    });
    // Sturdy retainer stopper board blocking rear behind horizontal rows
    var stopBoard = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.036), stopperPanelMat);
    stopBoard.position.set(0.0, 1.15, -0.34);
    stopBoard.castShadow = true;
    stopBoard.receiveShadow = true;
    var stopTopRail = new THREE.Mesh(new THREE.BoxGeometry(0.87, 0.018, 0.044), stopperAccentMat);
    stopTopRail.position.set(0.0, 1.325, -0.34);
    this.drinkBackstopGroup.add(stopBoard, stopTopRail);

    // Upright blocking row of tubes/bottles wedged tightly along the rear stopper (like drink_tube.jpg!)
    [-0.36, -0.26, -0.16, -0.06, 0.04, 0.14, 0.24, 0.34].forEach(function (ux, idx) {
      var uCan = createDrinkBottle(this.textures.drinks, idx % 3, 1.02);
      uCan.position.set(ux, 1.08, -0.285);
      this.drinkBackstopGroup.add(uCan);
    }, this);
    this.drinkBackstopGroup.visible = false;
    this.displayRoot.add(this.drinkBackstopGroup);

    // --- 3. BOXES ("Make sure càng có thể bám được" — flat base + angled crisscrossed playable boxes!) ---
    this.goodsBoxGroup = new THREE.Group();
    // Neat facing base & rear stacked rows (echoing box_cookies.jpg & box_oreo.jpg!)
    var baseBoxGrid = [
      // Base facing floor layer on right deck
      { x: 0.06, y: 1.016, z: 0.35, v: 0 }, { x: 0.26, y: 1.016, z: 0.35, v: 1 },
      { x: 0.06, y: 1.016, z: 0.21, v: 1 }, { x: 0.26, y: 1.016, z: 0.21, v: 0 },
      { x: 0.06, y: 1.016, z: 0.07, v: 0 }, { x: 0.26, y: 1.016, z: 0.07, v: 1 },
      // Rear neat display wall (3 tiers facing front)
      { x: -0.30, y: 1.016, z: -0.34, v: 0 }, { x: -0.10, y: 1.016, z: -0.34, v: 1 }, { x: 0.10, y: 1.016, z: -0.34, v: 0 }, { x: 0.30, y: 1.016, z: -0.34, v: 1 },
      { x: -0.30, y: 1.090, z: -0.34, v: 1 }, { x: -0.10, y: 1.090, z: -0.34, v: 0 }, { x: 0.10, y: 1.090, z: -0.34, v: 1 }, { x: 0.30, y: 1.090, z: -0.34, v: 0 },
      { x: -0.20, y: 1.164, z: -0.34, v: 0 }, { x: 0.02, y: 1.164, z: -0.34, v: 1 }, { x: 0.24, y: 1.164, z: -0.34, v: 0 },
      { x: -0.08, y: 1.238, z: -0.34, v: 1 }, { x: 0.14, y: 1.238, z: -0.34, v: 0 },
      // Mid-back filler stack
      { x: -0.28, y: 1.016, z: -0.16, v: 1 }, { x: -0.08, y: 1.016, z: -0.16, v: 0 }, { x: 0.14, y: 1.016, z: -0.16, v: 1 }, { x: 0.33, y: 1.016, z: -0.16, v: 0 }
    ];
    baseBoxGrid.forEach(function (sp) {
      var bx = createPrizeBox(this.textures.boxes, sp.v, 0.175, 0.070, 0.105);
      bx.position.set(sp.x, sp.y, sp.z);
      this.goodsBoxGroup.add(bx);
    }, this);

    // Angled, crisscrossed playable boxes on top leaving intentional claw-hook gaps!
    var angledBoxes = [
      { x: 0.31, y: 1.11, z: 0.28, rx: 0.16, ry: -0.55, rz: 0.24, v: 1 },
      { x: 0.32, y: 1.13, z: 0.02, rx: -0.18, ry: 0.42, rz: -0.22, v: 0 },
      { x: 0.18, y: 1.13, z: -0.10, rx: 0.22, ry: 0.65, rz: 0.14, v: 2 },
      { x: -0.04, y: 1.12, z: -0.12, rx: -0.14, ry: -0.48, rz: 0.26, v: 1 },
      { x: -0.26, y: 1.11, z: -0.12, rx: 0.18, ry: 0.36, rz: -0.20, v: 0 },
      { x: 0.30, y: 1.21, z: -0.16, rx: -0.22, ry: -0.32, rz: 0.18, v: 0 },
      // HERO TARGET BOX directly under the Gold JS Claw (angled cleanly for 3-prong edge grip!)
      { x: 0.13, y: 1.13, z: 0.14, rx: 0.20, ry: -0.32, rz: 0.24, v: 0 }
    ];
    angledBoxes.forEach(function (sp) {
      var ab = createPrizeBox(this.textures.boxes, sp.v, 0.170, 0.068, 0.104);
      ab.position.set(sp.x, sp.y, sp.z);
      ab.rotation.set(sp.rx, sp.ry, sp.rz);
      this.goodsBoxGroup.add(ab);
    }, this);
    this.goodsBoxGroup.visible = false;
    this.displayRoot.add(this.goodsBoxGroup);

    // Emerald Contact Grip Guide Ring around Hero Box
    this.boxGripGuideGroup = new THREE.Group();
    var boxRingMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.85
    });
    var boxRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.0045, 10, 42), boxRingMat);
    boxRing.rotation.x = Math.PI / 2;
    boxRing.position.set(0.13, 1.135, 0.14);
    this.boxGripGuideGroup.add(boxRing);
    this.boxGripGuideGroup.visible = false;
    this.displayRoot.add(this.boxGripGuideGroup);

    // --- 4. BIG BAGS ("Make sure có thể grab được cả túi" — jumbo 5-pack noodles/snacks!) ---
    this.goodsBigBagGroup = new THREE.Group();
    // Neat facing base & rear stacked jumbo 5-packs (echoing bigbag_shin_red.jpg & bigbag_shin_mix.jpg!)
    var bigBagBase = [
      // Lower facing row on right deck
      { x: 0.10, y: 1.044, z: 0.34, ry: 0.04, v: 0 },
      { x: 0.31, y: 1.044, z: 0.34, ry: -0.06, v: 1 },
      { x: 0.32, y: 1.044, z: 0.14, ry: -0.12, v: 0 },
      // Rear stacked wall (2–3 tiers high, facing front glass)
      { x: -0.32, y: 1.044, z: -0.32, ry: 0.08, v: 0 },
      { x: -0.11, y: 1.044, z: -0.32, ry: 0.02, v: 2 },
      { x: 0.11, y: 1.044, z: -0.32, ry: -0.02, v: 0 },
      { x: 0.32, y: 1.044, z: -0.32, ry: -0.08, v: 1 },
      { x: -0.30, y: 1.174, z: -0.32, ry: 0.06, v: 1 },
      { x: -0.09, y: 1.174, z: -0.32, ry: 0.0, v: 0 },
      { x: 0.12, y: 1.174, z: -0.32, ry: -0.04, v: 2 },
      { x: 0.32, y: 1.174, z: -0.32, ry: -0.08, v: 0 },
      { x: 0.02, y: 1.304, z: -0.32, ry: 0.0, v: 0 },
      { x: 0.24, y: 1.304, z: -0.32, ry: -0.06, v: 1 },
      // Playable angled packs across mid deck
      { x: -0.26, y: 1.06, z: -0.12, rx: -0.18, ry: 0.22, rz: 0.08, v: 2 },
      { x: -0.04, y: 1.08, z: -0.11, rx: -0.15, ry: -0.18, rz: -0.10, v: 1 },
      { x: 0.22, y: 1.14, z: -0.11, rx: -0.20, ry: -0.28, rz: 0.12, v: 0 },
      { x: 0.33, y: 1.20, z: 0.04, rx: -0.22, ry: -0.40, rz: -0.12, v: 1 },
      // HERO JUMBO 5-PACK directly under the wide-opened Gold JS Claw!
      { x: 0.14, y: 1.125, z: 0.15, rx: -0.10, ry: -0.24, rz: 0.06, v: 0 }
    ];
    bigBagBase.forEach(function (sp) {
      var pack = createBigBagPack(this.textures.bigBags, sp.v, 1.0);
      pack.position.set(sp.x, sp.y, sp.z);
      pack.rotation.set(sp.rx || 0, sp.ry || 0, sp.rz || 0);
      this.goodsBigBagGroup.add(pack);
    }, this);
    this.goodsBigBagGroup.visible = false;
    this.displayRoot.add(this.goodsBigBagGroup);

    // Emerald Full-Span Grab Halo Ring around Hero Big Bag
    this.bigBagSpanGuideGroup = new THREE.Group();
    var bagRingMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.85
    });
    var bagRing = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.005, 10, 44), bagRingMat);
    bagRing.rotation.x = Math.PI / 2;
    bagRing.position.set(0.14, 1.135, 0.15);
    this.bigBagSpanGuideGroup.add(bagRing);
    this.bigBagSpanGuideGroup.visible = false;
    this.displayRoot.add(this.bigBagSpanGuideGroup);
  };

  CatcherScene.prototype._applyChuteGap = function () {
    var g = clamp(this.chuteGap, 0, 1);
    var shift = lerp(0.0, 0.08, g);

    // ONLY 3 upright plushies (A, B, C) stand ON TOP OF the flat face-up base layer inside the L-corridor!
    // A: Midway along right side of drop chute
    this.plushA.position.set(0.03 + shift, 1.092, 0.23);
    // B: Inner diagonal corner of the L-corridor
    this.plushB.position.set(0.03 + shift, 1.092, -0.055 - shift * 0.45);
    // C: Midway along back side of drop chute
    this.plushC.position.set(-0.25, 1.092, -0.055 - shift * 0.45);

    if (this.tossGapHighlight) {
      this._rebuildTossGapHighlight();
    }
  };

  CatcherScene.prototype._applyBarrierHeight = function () {
    var plushH = 0.20;
    var h = clamp(this.barrierRatio, 0.25, 0.95) * plushH;

    this.barrierWallScaler.scale.y = h;
    this.barrierTopEdge.position.y = 0.98 + h;

    // Color feedback on glowing top edge of acrylic barrier
    var col, em;
    if (this.barrierRatio < 0.43) {
      col = 0x38bdf8; em = 0x0ea5e9; // Cyan: Low / Easy
    } else if (this.barrierRatio <= 0.57) {
      col = 0x34d399; em = 0x10b981; // Emerald: Optimal 1/2 Plush
    } else if (this.barrierRatio <= 0.68) {
      col = 0xfbbf24; em = 0xf59e0b; // Amber: Challenging
    } else {
      col = 0xfb7185; em = 0xf43f5e; // Red: Too high / Discouraging
    }
    this.barrierEdgeMat.color.setHex(col);
    this.barrierEdgeMat.emissive.setHex(em);

    if (this.rulerLiveBar) {
      this.rulerLiveBar.position.y = 0.98 + h;
      this.rulerLiveBar.material.color.setHex(col);
      this.rulerLiveBar.material.emissive.setHex(em);
    }
  };

  // --------------------------------------------------------------------------
  // 3D Visual Training Overlays (Arcs, Gap Zone, Height Ruler, Depth Laser)
  // --------------------------------------------------------------------------
  CatcherScene.prototype._makeCurveArrow = function (points, colorHex, radius) {
    var grp = new THREE.Group();
    var curve = new THREE.CatmullRomCurve3(points);
    var mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.90,
      roughness: 0.32
    });
    var tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, radius || 0.008, 10, false), mat);
    grp.add(tube);

    // Arrowhead at end
    var endPt = points[points.length - 1];
    var tan = curve.getTangent(1).normalize();
    var cone = new THREE.Mesh(new THREE.ConeGeometry((radius || 0.008) * 2.6, (radius || 0.008) * 5.2, 12), mat);
    cone.position.copy(endPt);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    grp.add(cone);
    return grp;
  };

  CatcherScene.prototype._buildTrainingOverlays = function () {
    // === TAB 1: 2-STAGE TRAJECTORY ARCS ===
    this.techOverlayGroup = new THREE.Group();
    this.cabinetGroup.add(this.techOverlayGroup);

    // Stage 1: Swing-back toward chute during descent (Deep Amber-Vermilion)
    this.arcStage1 = this._makeCurveArrow([
      new THREE.Vector3(0.14, 1.56, 0.14),
      new THREE.Vector3(0.03, 1.44, 0.17),
      new THREE.Vector3(-0.04, 1.28, 0.18)
    ], 0xd97706, 0.0085);

    // Stage 2: Forward swing into prize to Grab (Deep Cobalt)
    this.arcStage2 = this._makeCurveArrow([
      new THREE.Vector3(-0.04, 1.28, 0.18),
      new THREE.Vector3(0.06, 1.18, 0.16),
      new THREE.Vector3(0.15, 1.20, 0.14)
    ], 0x0284c7, 0.0085);

    // Tab 1 Demo 1 (No Swing): Straight vertical drop arrow + Opposite-to-chute backward toss arc (Red)
    this.arcNoSkillDrop = this._makeCurveArrow([
      new THREE.Vector3(0.14, 1.56, 0.14),
      new THREE.Vector3(0.14, 1.38, 0.14),
      new THREE.Vector3(0.14, 1.22, 0.14)
    ], 0x64748b, 0.0075);

    // Demo 1 Stage 3: No-Swing straight grab ALWAYS tosses AWAY from the front-left chute (+X, -Z inward!)
    this.arcStage3Figure = this._makeCurveArrow([
      new THREE.Vector3(0.14, 1.24, 0.14),
      new THREE.Vector3(0.15, 1.50, 0.12),
      new THREE.Vector3(0.24, 1.56, 0.04),
      new THREE.Vector3(0.33, 1.38, -0.04),
      new THREE.Vector3(0.36, 1.15, -0.10)
    ], 0xe63b1e, 0.0095);

    // Demo 2 Stage 3: With Swing & Hook Skill (Bấu) — pulls & flips plush cleanly TOWARD and INTO the drop chute (Emerald!)
    this.arcStage3Doll = this._makeCurveArrow([
      new THREE.Vector3(0.14, 1.22, 0.14),
      new THREE.Vector3(0.06, 1.38, 0.17),
      new THREE.Vector3(-0.07, 1.34, 0.21),
      new THREE.Vector3(-0.20, 1.22, 0.24),
      new THREE.Vector3(-0.26, 0.90, 0.25)
    ], 0x0f766e, 0.0095);
    this.arcStage3Doll.visible = false;

    this.techOverlayGroup.add(this.arcNoSkillDrop, this.arcStage1, this.arcStage2, this.arcStage3Figure, this.arcStage3Doll);

    // === TAB 2: SOP GUIDES (Toss Gap, Barrier Ruler, Corner Slope Arrow) ===
    this.sopOverlayGroup = new THREE.Group();
    this.cabinetGroup.add(this.sopOverlayGroup);

    // Step 5: Toss Gap deck highlight zone
    this.tossGapHighlight = new THREE.Group();
    this.sopOverlayGroup.add(this.tossGapHighlight);
    this._rebuildTossGapHighlight();

    // Step 6: Barrier Height Reference Ruler + Reference Plush beside barrier
    this.step6RulerGroup = new THREE.Group();
    this.refPlushStep6 = createKawaiiPlush(this.plushGeos, 0, 1.0);
    this.refPlushStep6.position.set(0.03, 0.98, 0.34);
    this.refPlushStep6.rotation.set(0, -0.25, 0);
    this.step6RulerGroup.add(this.refPlushStep6);

    // Vertical ruler post right next to front corner of L-barrier
    var rulerPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, 0.23, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x64748b, emissiveIntensity: 0.4 })
    );
    rulerPost.position.set(-0.055, 1.095, 0.435);
    this.step6RulerGroup.add(rulerPost);

    // 100% Plush top reference line (white)
    var tickTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.004, 0.004),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.7 })
    );
    tickTop.position.set(0.02, 1.18, 0.435);
    this.step6RulerGroup.add(tickTop);

    // 50% Ideal (1/2 Plush) glowing gold reference line
    var tickHalf = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.006, 0.006),
      new THREE.MeshStandardMaterial({ color: 0xf5b800, emissive: 0xf5b800, emissiveIntensity: 1.5 })
    );
    tickHalf.position.set(0.02, 1.08, 0.435);
    this.step6RulerGroup.add(tickHalf);

    // Live indicator bar tracking barrier height
    this.rulerLiveBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.009, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 1.8 })
    );
    this.rulerLiveBar.position.set(-0.055, 1.08, 0.435);
    this.step6RulerGroup.add(this.rulerLiveBar);
    this.sopOverlayGroup.add(this.step6RulerGroup);

    // Step 7: Corner Slope Glowing Curved 3D Arrow
    this.slopeArrowGroup = this._makeCurveArrow([
      new THREE.Vector3(-0.08, 1.24, 0.16),
      new THREE.Vector3(0.10, 1.36, -0.04),
      new THREE.Vector3(0.32, 1.56, -0.28)
    ], 0xf5b800, 0.011);
    this.sopOverlayGroup.add(this.slopeArrowGroup);

    // === TAB 3: LIVE SETTINGS LAB OVERLAYS ===
    this.labOverlayGroup = new THREE.Group();
    this.cabinetGroup.add(this.labOverlayGroup);

    // BM: Drop Depth Horizontal Laser Plane
    this.depthLaserGroup = new THREE.Group();
    this.depthPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var laserMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.84), this.depthPlaneMat);
    laserMesh.rotation.x = -Math.PI / 2;
    this.depthLaserGroup.add(laserMesh);

    // Glowing border around laser plane
    var borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.88, 0.004, 0.84));
    this.depthBorderMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
    this.depthBorder = new THREE.LineSegments(borderGeo, this.depthBorderMat);
    this.depthLaserGroup.add(this.depthBorder);
    this.depthLaserGroup.position.set(0, 1.12, 0);
    this.labOverlayGroup.add(this.depthLaserGroup);

    // BB/BC: Live Parabolic Toss Preview Curve
    this.labTossCurveMesh = new THREE.Mesh(
      new THREE.BufferGeometry(),
      new THREE.MeshStandardMaterial({
        color: 0xf5b800,
        emissive: 0xf5b800,
        emissiveIntensity: 1.3,
        transparent: true,
        opacity: 0.85
      })
    );
    this.labOverlayGroup.add(this.labTossCurveMesh);

    // BK: Live Swing Pendulum Cone Indicator
    this.labSwingArcMesh = new THREE.Mesh(
      new THREE.BufferGeometry(),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.78
      })
    );
    this.labOverlayGroup.add(this.labSwingArcMesh);

    this._updateLabVisualGuides();
  };

  CatcherScene.prototype._rebuildTossGapHighlight = function () {
    while (this.tossGapHighlight.children.length > 0) {
      var child = this.tossGapHighlight.children[0];
      if (child.geometry) child.geometry.dispose();
      this.tossGapHighlight.remove(child);
    }
    var g = clamp(this.chuteGap, 0, 1);
    var gapW = lerp(0.14, 0.22, g);
    var col = g < 0.25 ? 0x0284c7 : (g <= 0.65 ? 0x10b981 : 0xd97706);
    var mat = new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.30,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    // Translucent highlight hovering right above the flat face-up base layer (y = 1.078) so BOTH the base layer underneath AND the empty upper L-zone read clearly!
    var stripR = new THREE.Mesh(new THREE.PlaneGeometry(gapW, 0.39), mat);
    stripR.rotation.x = -Math.PI / 2;
    stripR.position.set(-0.068 + gapW / 2, 1.078, 0.245);
    var stripB = new THREE.Mesh(new THREE.PlaneGeometry(0.39 + gapW, gapW), mat);
    stripB.rotation.x = -Math.PI / 2;
    stripB.position.set(-0.265 + gapW / 2, 1.078, 0.050 - gapW / 2);

    // Crisp outer emerald boundary line outlining the empty L-corridor (like staff SOP diagram!)
    var xIn = -0.068;
    var xOut = xIn + gapW;
    var zFront = 0.44;
    var zIn = 0.050;
    var zBack = zIn - gapW;
    var xLeft = -0.46;
    var outlinePts = [
      new THREE.Vector3(xIn, 1.081, zFront),
      new THREE.Vector3(xOut, 1.081, zFront),
      new THREE.Vector3(xOut, 1.081, zBack),
      new THREE.Vector3(xLeft, 1.081, zBack),
      new THREE.Vector3(xLeft, 1.081, zIn),
      new THREE.Vector3(xIn, 1.081, zIn),
      new THREE.Vector3(xIn, 1.081, zFront)
    ];
    var outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
    var outlineLine = new THREE.Line(outlineGeo, new THREE.LineBasicMaterial({ color: col }));

    this.tossGapHighlight.add(stripR, stripB, outlineLine);
  };

  CatcherScene.prototype._updateLabVisualGuides = function () {
    // 1. BM Drop Depth Laser Plane Height (Matches exact claw tip world Y!)
    // BM 30 -> y=1.25 (too shallow); BM 68 -> y=1.108 (optimal); BM 80+ -> <=1.06 (hits decorative base!)
    var bmNorm = (this.labBM - 30) / 70; // 0..1
    var laserY = lerp(1.25, 0.99, bmNorm);
    this.depthLaserGroup.position.y = laserY;

    var hitsBase = this.labBM >= 80;
    var tooShallow = this.labBM <= 45;
    var lCol = hitsBase ? 0xe63b1e : (tooShallow ? 0xd97706 : 0x0284c7);
    this.depthPlaneMat.color.setHex(lCol);
    this.depthPlaneMat.opacity = hitsBase ? 0.30 : 0.16;
    this.depthBorderMat.color.setHex(lCol);

    // 2. BB/BC Parabolic Toss Preview Curve
    var pts;
    var colHex;
    if (this.labVoltMode === 'doll') {
      pts = [
        new THREE.Vector3(0.14, 1.48, 0.14),
        new THREE.Vector3(-0.05, 1.49, 0.19),
        new THREE.Vector3(-0.24, 1.46, 0.24),
        new THREE.Vector3(-0.26, 0.96, 0.25)
      ];
      colHex = 0x0f766e;
    } else {
      // Taiwan Catcher Figure Mode ALWAYS tosses BACKWARD / OPPOSITE to the front-left chute (+X, -Z inward!)
      var reach = lerp(0.02, 0.28, this.labBC / 5.0);
      var endX = 0.14 + reach;
      var endZ = lerp(0.14, -0.14, this.labBC / 5.0);
      var apexY = 1.48 + lerp(0.01, 0.12, this.labBC / 5.0);
      pts = [
        new THREE.Vector3(0.14, 1.48, 0.14),
        new THREE.Vector3(lerp(0.14, endX, 0.42), apexY, lerp(0.14, endZ, 0.42)),
        new THREE.Vector3(lerp(0.14, endX, 0.78), 1.34, lerp(0.14, endZ, 0.78)),
        new THREE.Vector3(endX, 1.14, endZ)
      ];
      colHex = this.labBC >= 4.0 ? 0xbe123c : (this.labBC <= 0.5 ? 0xd97706 : 0xe63b1e);
    }
    var tCurve = new THREE.CatmullRomCurve3(pts);
    var newGeo = new THREE.TubeGeometry(tCurve, 32, 0.008, 8, false);
    if (this.labTossCurveMesh.geometry) this.labTossCurveMesh.geometry.dispose();
    this.labTossCurveMesh.geometry = newGeo;
    this.labTossCurveMesh.material.color.setHex(colHex);
    this.labTossCurveMesh.material.emissive.setHex(colHex);
    this.labTossCurveMesh.material.emissiveIntensity = 0.32;

    // 3. BK Swing Amplitude Pendulum Arc
    var maxAng = lerp(0.12, 0.62, (this.labBK - 1) / 9);
    var sPts = [];
    var pivot = new THREE.Vector3(0.14, 1.56, 0.14);
    var rad = 0.30;
    for (var i = 0; i <= 18; i++) {
      var a = lerp(-maxAng, maxAng, i / 18);
      sPts.push(new THREE.Vector3(pivot.x + Math.sin(a) * rad, pivot.y - Math.cos(a) * rad, pivot.z));
    }
    var sCurve = new THREE.CatmullRomCurve3(sPts);
    var sGeo = new THREE.TubeGeometry(sCurve, 24, 0.0055, 8, false);
    if (this.labSwingArcMesh.geometry) this.labSwingArcMesh.geometry.dispose();
    this.labSwingArcMesh.geometry = sGeo;
    var sCol = this.labBK >= 8 ? 0xe63b1e : (this.labBK <= 2 ? 0xd97706 : 0x0284c7);
    this.labSwingArcMesh.material.color.setHex(sCol);
    this.labSwingArcMesh.material.emissive.setHex(sCol);
    this.labSwingArcMesh.material.emissiveIntensity = 0.28;
  };

  CatcherScene.prototype._buildSparkles = function () {
    var geo = new THREE.OctahedronGeometry(0.018, 0);
    for (var i = 0; i < 18; i++) {
      var mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xffd54f : 0x34d399,
        transparent: true,
        opacity: 0
      });
      var m = new THREE.Mesh(geo, mat);
      m.visible = false;
      this.cabinetGroup.add(m);
      this.sparklePool.push({
        mesh: m,
        vel: new THREE.Vector3(),
        age: 0,
        life: 1.0
      });
    }
  };

  CatcherScene.prototype._triggerWinSparkles = function () {
    this.sparkleActive = 1.25;
    for (var i = 0; i < this.sparklePool.length; i++) {
      var sp = this.sparklePool[i];
      var ang = (i / this.sparklePool.length) * Math.PI * 2 + Math.random() * 0.4;
      var spd = 0.25 + Math.random() * 0.42;
      sp.mesh.position.set(-0.26, 0.88, 0.24);
      sp.vel.set(Math.cos(ang) * spd, 0.45 + Math.random() * 0.55, Math.sin(ang) * spd);
      sp.age = 0;
      sp.life = 0.85 + Math.random() * 0.4;
      sp.mesh.visible = true;
      sp.mesh.material.opacity = 1;
    }
  };

  CatcherScene.prototype._updateSparkles = function (dt) {
    if (this.sparkleActive <= 0) return;
    this.sparkleActive -= dt;
    for (var i = 0; i < this.sparklePool.length; i++) {
      var sp = this.sparklePool[i];
      sp.age += dt;
      if (sp.age < sp.life) {
        sp.vel.y -= 1.2 * dt;
        sp.mesh.position.addScaledVector(sp.vel, dt);
        sp.mesh.rotation.x += 5 * dt;
        sp.mesh.rotation.y += 6 * dt;
        sp.mesh.material.opacity = 1 - sp.age / sp.life;
      } else {
        sp.mesh.visible = false;
      }
    }
  };

  // --------------------------------------------------------------------------
  // Mode & SOP Visibility Sync
  // --------------------------------------------------------------------------
  CatcherScene.prototype._syncSceneVisibility = function () {
    var isSnack = (this.mode === 'lab' && this.labPreset === 'snack');
    var isSopOther = (this.mode === 'sop' && this.sopGoodsType !== 'plush');

    // Overlays
    this.techOverlayGroup.visible = (this.mode === 'technique');
    this.sopOverlayGroup.visible = (this.mode === 'sop' && !isSopOther);
    this.labOverlayGroup.visible = (this.mode === 'lab');

    // Always hide extra Tab-02 goods showcases unless actively selected in Tab 02!
    if (this.goodsSnackGroup) this.goodsSnackGroup.visible = (isSopOther && this.sopGoodsType === 'snack');
    if (this.goodsDrinkGroup) this.goodsDrinkGroup.visible = (isSopOther && this.sopGoodsType === 'drink');
    if (this.drinkBackstopGroup) this.drinkBackstopGroup.visible = (isSopOther && this.sopGoodsType === 'drink');
    if (this.goodsBoxGroup) this.goodsBoxGroup.visible = (isSopOther && this.sopGoodsType === 'box');
    if (this.boxGripGuideGroup) this.boxGripGuideGroup.visible = (isSopOther && this.sopGoodsType === 'box');
    if (this.goodsBigBagGroup) this.goodsBigBagGroup.visible = (isSopOther && this.sopGoodsType === 'bigbag');
    if (this.bigBagSpanGuideGroup) this.bigBagSpanGuideGroup.visible = (isSopOther && this.sopGoodsType === 'bigbag');

    if (this.mode === 'technique') {
      // Full plush display + hero prize ready for 2-stage animation (cardboard riser completely hidden inside plush pile!)
      this.defaultDeckGroup.visible = true;
      this.fillerPlushGroup.visible = false;
      this.fillerSnackGroup.visible = false;
      this.baseLayerGroup.visible = true;
      this.perimeterGroup.visible = true;
      this.chuteEdgeGroup.visible = true;
      this.cornerSlopeGroup.visible = true;
      this.snackPileGroup.visible = false;
      this.barrierGroup.visible = true;
      this.activePrizeAnchor.visible = true;
      this.heroPlush.visible = true;
      this.heroSnack.visible = false;
      var isSkillDemo = (this.techVoltMode === 'skill');
      this.arcNoSkillDrop.visible = !isSkillDemo;
      this.arcStage1.visible = isSkillDemo;
      this.arcStage2.visible = isSkillDemo;
      this.arcStage3Figure.visible = !isSkillDemo;
      this.arcStage3Doll.visible = isSkillDemo;
    } else if (this.mode === 'sop') {
      if (isSopOther) {
        // Dedicated 3D showcase for Snack / Drink / Box / Big Bag!
        this.defaultDeckGroup.visible = true;
        this.fillerPlushGroup.visible = false;
        this.fillerSnackGroup.visible = false;
        this.baseLayerGroup.visible = false;
        this.perimeterGroup.visible = false;
        this.chuteEdgeGroup.visible = false;
        this.cornerSlopeGroup.visible = false;
        this.snackPileGroup.visible = false;
        this.barrierGroup.visible = true;
        this.activePrizeAnchor.visible = false;

        // Position Gold JS Claw thoughtfully to demonstrate each product's special rule!
        this.clawState.swingX = 0;
        this.clawState.swingZ = 0;
        if (this.sopGoodsType === 'snack') {
          this.clawState.gx = 0.08;
          this.clawState.gz = 0.14;
          this.clawState.cordLen = 0.07;
          this.clawState.open = 0.72;
        } else if (this.sopGoodsType === 'drink') {
          this.clawState.gx = 0.12;
          this.clawState.gz = 0.14;
          this.clawState.cordLen = 0.07;
          this.clawState.open = 0.62;
        } else if (this.sopGoodsType === 'box') {
          this.clawState.gx = 0.13;
          this.clawState.gz = 0.14;
          this.clawState.cordLen = 0.198;
          this.clawState.open = 0.34;
        } else if (this.sopGoodsType === 'bigbag') {
          this.clawState.gx = 0.14;
          this.clawState.gz = 0.15;
          this.clawState.cordLen = 0.184;
          this.clawState.open = 0.72;
        }
        this._updateClawVisuals();
      } else {
        // Progressive 7-Step Plush SOP assembly!
        // Step 2 & 3 reveal the back-center cardboard stock-saver box; from Step 4+ outer plushies seal it completely out of sight!
        var s = this.sopStep;
        this.defaultDeckGroup.visible = true;
        this.fillerPlushGroup.visible = (s === 2 || s === 3);
        this.fillerSnackGroup.visible = false;
        this.baseLayerGroup.visible = (s >= 3);
        this.perimeterGroup.visible = (s >= 4);
        this.chuteEdgeGroup.visible = (s >= 5);
        this.barrierGroup.visible = (s >= 6);
        this.cornerSlopeGroup.visible = (s >= 7);
        this.snackPileGroup.visible = false;
        this.activePrizeAnchor.visible = false;

        this.tossGapHighlight.visible = (s === 5);
        this.step6RulerGroup.visible = (s === 6);
        this.slopeArrowGroup.visible = (s === 7);

        // Position claw gracefully depending on SOP step
        if (s === 1) {
          this.clawState.gx = 0.04;
          this.clawState.gz = 0.16;
          this.clawState.cordLen = 0.14;
          this.clawState.swingX = 0;
          this.clawState.swingZ = 0;
          this.clawState.open = 0.65;
        } else {
          this.clawState.gx = 0.24;
          this.clawState.gz = -0.18;
          this.clawState.cordLen = 0.04;
          this.clawState.swingX = 0;
          this.clawState.swingZ = 0;
          this.clawState.open = 0.45;
        }
        this._updateClawVisuals();
      }
    } else if (this.mode === 'lab') {
      this.defaultDeckGroup.visible = !isSnack;
      this.fillerPlushGroup.visible = false;
      this.fillerSnackGroup.visible = isSnack;
      this.baseLayerGroup.visible = !isSnack;
      this.perimeterGroup.visible = !isSnack;
      this.chuteEdgeGroup.visible = !isSnack;
      this.cornerSlopeGroup.visible = !isSnack;
      this.snackPileGroup.visible = isSnack;
      this.barrierGroup.visible = true;
      this.activePrizeAnchor.visible = true;
      this.heroPlush.visible = !isSnack;
      this.heroSnack.visible = isSnack;

      if (!this.labTesting) {
        this.heroRestPos.set(0.14, isSnack ? 1.04 : 1.08, 0.14);
        this.activePrizeAnchor.position.copy(this.heroRestPos);
        this.activePrizeAnchor.rotation.set(0, -0.25, 0);
        this.clawState.gx = 0.14;
        this.clawState.gz = 0.14;
        this.clawState.cordLen = 0.05;
        this.clawState.swingX = 0;
        this.clawState.swingZ = 0;
        this.clawState.open = 0.68;
        this._updateClawVisuals();
      }
      this._updateLabVisualGuides();
    }
  };

  // --------------------------------------------------------------------------
  // Tab 1 Animation: 2-Stage Swing-Back -> Grab -> Lift & Toss / Carry
  // --------------------------------------------------------------------------
  CatcherScene.prototype._updateTechniqueAnimation = function (dt) {
    if (this.techPlaying) {
      this.techTime += dt * this.techSpeed;
      if (this.techTime >= this.techCycleDuration) {
        this.techTime = 0;
      }
    }

    var T = this.techCycleDuration;
    var t = this.techTime;
    var norm = t / T; // 0..1

    var st = this.clawState;
    var stage = 1;
    var joyTilt = 0;
    var btnPress = 0;

    // Phase breakdown:
    // 0.00 - 0.16: Jiggle joystick & start swinging claw
    // 0.16 - 0.36: Stage 1 — Descending while swinging BACK toward drop chute (-X)
    // 0.36 - 0.52: Stage 2 — Swinging FORWARD (+X) into target plush & closing prongs tightly!
    // 0.52 - 0.90: Stage 3 — Lift up & either Toss (Figure) or Carry smoothly to chute (Doll/BigDoll)
    // 0.90 - 1.00: Brief hold & celebrate before smooth loop reset

    var prizePos = this.heroRestPos.clone();
    var prizeRot = new THREE.Euler(0, -0.28, 0);
    var isSkillDemo = (this.techVoltMode === 'skill');

    if (!isSkillDemo) {
      // =====================================================================
      // DEMO 1: KHÔNG LẮC CÀNG (NO SWING SKILL)
      // Drops straight down -> grabs straight -> lifts to peak -> ALWAYS tossed BACKWARD AWAY from chute (+X, -Z)!
      // =====================================================================
      if (norm < 0.32) {
        stage = 1;
        var d1 = smoothstep(norm / 0.32);
        st.gx = 0.14;
        st.gz = 0.14;
        st.cordLen = lerp(0.05, 0.228, d1);
        st.swingZ = 0;
        st.swingX = 0;
        st.open = 0.88;
        btnPress = norm < 0.10 ? 1 : 0;
      } else if (norm < 0.50) {
        stage = 2;
        var d2 = (norm - 0.32) / 0.18;
        st.gx = 0.14;
        st.gz = 0.14;
        st.cordLen = 0.228;
        st.swingZ = 0;
        st.swingX = 0;
        st.open = lerp(0.88, 0.18, smoothstep(clamp(d2 * 1.4, 0, 1)));
      } else if (norm < 0.90) {
        stage = 3;
        var d3 = (norm - 0.50) / 0.40;
        if (d3 < 0.42) {
          var ul = d3 / 0.42;
          st.gx = lerp(0.14, 0.16, smoothstep(ul));
          st.gz = lerp(0.14, 0.11, smoothstep(ul));
          st.cordLen = lerp(0.228, 0.045, smoothstep(ul));
          // Pull Power snaps backward (+X, AWAY from the front-left drop chute!)
          st.swingZ = lerp(0.0, 0.36, smoothstep(ul));
          st.swingX = lerp(0, -0.09, ul);
          st.open = 0.18;
          this._updateClawVisuals();
          this.getClawTipWorldPos(prizePos);
          prizePos.y -= 0.068;
          prizeRot.z = st.swingZ * 0.8;
        } else {
          var uf = clamp((d3 - 0.42) / 0.46, 0, 1);
          st.gx = lerp(0.16, -0.14, smoothstep(uf));
          st.gz = lerp(0.11, 0.22, smoothstep(uf));
          st.cordLen = 0.045;
          st.swingZ = lerp(0.36, 0.0, smoothstep(uf)) * Math.cos(uf * Math.PI * 1.5);
          st.swingX = 0;
          st.open = lerp(0.18, 0.90, clamp(uf * 3.0, 0, 1));

          // Always flung OPPOSITE to the drop chute (inward to back-right!)
          var pStart = new THREE.Vector3(0.20, 1.30, 0.10);
          var pEnd = new THREE.Vector3(0.35, 1.15, -0.10);
          prizePos.lerpVectors(pStart, pEnd, uf);
          prizePos.y += Math.sin(uf * Math.PI) * 0.24;
          prizeRot.set(-uf * 1.8, -0.3 + uf * 1.2, uf * 2.8);
        }
      } else {
        stage = 3;
        var d4 = (norm - 0.90) / 0.10;
        st.gx = lerp(st.gx, 0.14, d4 * 0.25);
        st.gz = lerp(st.gz, 0.14, d4 * 0.25);
        st.cordLen = 0.05;
        st.swingZ = 0;
        st.swingX = 0;
        st.open = 0.85;
        prizePos.set(0.35, 1.15, -0.10);
      }
    } else {
      // =====================================================================
      // DEMO 2: CÓ KỸ NĂNG LẮC CÀNG & BẤU (WITH SWING & HOOK SKILL)
      // Stage 1: Swing-back toward chute while descending ->
      // Stage 2: Advance forward & hook/pinch (bấu) plush at angle ->
      // Stage 3: Pull & flip plush TOWARD and INTO the drop chute! (WIN!)
      // =====================================================================
      if (norm < 0.16) {
        stage = 1;
        var u = norm / 0.16;
        var osc = Math.sin(u * Math.PI * 3.0);
        st.gx = 0.14 + osc * 0.035;
        st.gz = 0.14;
        st.cordLen = 0.05;
        st.swingZ = -osc * 0.34;
        st.swingX = 0;
        st.open = 0.85;
        joyTilt = osc * 0.42;
      } else if (norm < 0.36) {
        // Stage 1: Descending while swinging BACK toward the front-left chute (-X)
        stage = 1;
        var u1 = (norm - 0.16) / 0.20;
        var e1 = smoothstep(u1);
        st.gx = 0.14;
        st.gz = 0.14;
        st.cordLen = lerp(0.05, 0.185, e1);
        st.swingZ = lerp(-0.34, -0.44, Math.sin(u1 * Math.PI));
        st.swingX = lerp(0.02, 0.08, Math.sin(u1 * Math.PI));
        st.open = 0.92;
        btnPress = u1 < 0.25 ? 1 : 0;
      } else if (norm < 0.52) {
        // Stage 2: Swinging FORWARD (+X) & hooking/pinching (bấu) plush cleanly!
        stage = 2;
        var u2 = (norm - 0.36) / 0.16;
        st.gx = 0.14;
        st.gz = 0.14;
        st.cordLen = lerp(0.185, 0.228, smoothstep(clamp(u2 * 1.4, 0, 1)));
        st.swingZ = lerp(-0.32, 0.12, smoothstep(clamp(u2 * 1.25, 0, 1)));
        st.swingX = lerp(0.05, 0.0, u2);
        st.open = u2 < 0.45 ? 0.92 : lerp(0.92, 0.18, smoothstep((u2 - 0.45) / 0.55));
        btnPress = (u2 >= 0.42 && u2 <= 0.65) ? 1 : 0;
        if (u2 > 0.55) {
          prizePos.y = this.heroRestPos.y + (u2 - 0.55) * 0.03;
          prizeRot.z = -(u2 - 0.55) * 0.4;
        }
      } else if (norm < 0.90) {
        // Stage 3: Hook/swing momentum pulls & drags plush cleanly TOWARD and INTO the front-left chute!
        stage = 3;
        var u3 = (norm - 0.52) / 0.38;
        if (u3 < 0.44) {
          var ul2 = u3 / 0.44;
          st.gx = lerp(0.14, -0.04, smoothstep(ul2));
          st.gz = lerp(0.14, 0.20, smoothstep(ul2));
          st.cordLen = lerp(0.228, 0.11, smoothstep(ul2));
          // Angled hook swing carries plush toward the drop chute (-X)
          st.swingZ = lerp(0.12, -0.28, smoothstep(ul2));
          st.swingX = lerp(0, 0.06, ul2);
          st.open = 0.20;
          this._updateClawVisuals();
          this.getClawTipWorldPos(prizePos);
          prizePos.y -= 0.068;
          prizeRot.z = st.swingZ * 0.9;
        } else {
          var up = clamp((u3 - 0.44) / 0.50, 0, 1);
          st.gx = lerp(-0.04, -0.24, smoothstep(up));
          st.gz = lerp(0.20, 0.25, smoothstep(up));
          st.cordLen = lerp(0.11, 0.045, smoothstep(up));
          st.swingZ = lerp(-0.28, 0.0, smoothstep(up));
          st.swingX = 0;
          st.open = lerp(0.20, 0.90, clamp(up * 2.4, 0, 1));

          // Pulled smoothly over acrylic barrier right into purple chute (-0.26, 0.58, 0.25)!
          var sStart = new THREE.Vector3(-0.02, 1.24, 0.20);
          var sEnd = new THREE.Vector3(-0.26, 0.58, 0.25);
          prizePos.lerpVectors(sStart, sEnd, up);
          prizePos.y += Math.sin(up * Math.PI) * 0.18;
          prizeRot.set(up * 1.4, -0.28, -up * 2.4);

          if (up > 0.68 && up < 0.78 && this.sparkleActive <= 0) {
            this._triggerWinSparkles();
          }
        }
      } else {
        stage = 3;
        var u4 = (norm - 0.90) / 0.10;
        st.gx = lerp(st.gx, 0.14, u4 * 0.25);
        st.gz = lerp(st.gz, 0.14, u4 * 0.25);
        st.cordLen = 0.05;
        st.swingZ = 0;
        st.swingX = 0;
        st.open = 0.85;
        prizePos.set(-0.26, 0.58, 0.25);
      }
    }

    // Joystick & arcade button feedback
    if (this.joystickPivot) this.joystickPivot.rotation.z = joyTilt;
    if (this.arcadeBtnCap) this.arcadeBtnCap.position.y = btnPress ? 0.079 : 0.086;

    this._updateClawVisuals();
    this.activePrizeAnchor.position.copy(prizePos);
    this.activePrizeAnchor.rotation.copy(prizeRot);

    // Highlight active stage trajectory tube
    this.arcNoSkillDrop.children.forEach(function (m) { m.material.opacity = stage <= 2 ? 0.92 : 0.30; });
    this.arcStage1.children.forEach(function (m) { m.material.opacity = stage === 1 ? 0.95 : 0.28; });
    this.arcStage2.children.forEach(function (m) { m.material.opacity = stage === 2 ? 0.95 : 0.28; });
    var active3 = isSkillDemo ? this.arcStage3Doll : this.arcStage3Figure;
    active3.children.forEach(function (m) { m.material.opacity = stage === 3 ? 0.95 : 0.30; });

    if (this.callbacks.onTechTick) {
      this.callbacks.onTechTick(norm, stage);
    }
  };

  // --------------------------------------------------------------------------
  // Tab 3 Lab Live Physics Test Drop
  // --------------------------------------------------------------------------
  CatcherScene.prototype._updateLabTestDrop = function (dt) {
    if (!this.labTesting) return;

    this.labTestT += dt;
    var norm = clamp(this.labTestT / this.labTestDuration, 0, 1);
    var st = this.clawState;

    // Evaluate real physical behavior based on user's B1, B2/B3, BK, BM, BB/BC settings!
    var gripScam = this.labStrongV < 22;
    var tooShallow = this.labBM <= 44;
    var hitsBase = this.labBM >= 80;
    var wildSwing = this.labBK >= 8;

    var swingAmp = lerp(0.10, 0.58, (this.labBK - 1) / 9);
    // Exact dropCord so claw rubber tips stop right at the BM laser plane!
    var bmNorm = (this.labBM - 30) / 70;
    var laserY = lerp(1.25, 0.99, bmNorm);
    var dropCord = clamp(1.650 - 0.335 - laserY, 0.065, 0.325);

    var prizePos = this.heroRestPos.clone();
    var prizeRot = new THREE.Euler(0, -0.25, 0);

    if (norm < 0.28) {
      // Descend with BK swing amplitude
      var u1 = norm / 0.28;
      st.gx = 0.14;
      st.gz = 0.14;
      st.cordLen = lerp(0.05, dropCord, smoothstep(u1));
      st.swingZ = -Math.sin(u1 * Math.PI * (wildSwing ? 2.5 : 1.1)) * swingAmp;
      st.swingX = wildSwing ? Math.cos(u1 * Math.PI * 2.0) * 0.18 : 0;
      st.open = 0.90;
    } else if (norm < 0.44) {
      // Grab attempt
      var u2 = (norm - 0.28) / 0.16;
      st.cordLen = dropCord;
      st.swingZ = wildSwing ? Math.sin(u2 * Math.PI * 2.0) * 0.38 : lerp(-0.18, 0.08, smoothstep(u2));
      st.swingX = 0;
      st.open = lerp(0.90, gripScam ? 0.55 : 0.18, smoothstep(u2));
    } else if (norm < 0.88) {
      var u3 = (norm - 0.44) / 0.44;

      if (tooShallow) {
        // Missed prize completely — claw never reached low enough!
        st.cordLen = lerp(dropCord, 0.05, smoothstep(clamp(u3 * 2, 0, 1)));
        st.swingZ = 0;
        st.open = 0.25;
        this.labTestOutcome = 'shallow';
      } else if (gripScam) {
        // SCAM GRIP: tries to lift slightly, slips immediately & drops back!
        st.cordLen = lerp(dropCord, 0.05, smoothstep(clamp(u3 * 1.6, 0, 1)));
        st.swingZ = 0;
        st.open = lerp(0.55, 0.85, clamp(u3 * 2.5, 0, 1));
        var slipLift = u3 < 0.22 ? Math.sin((u3 / 0.22) * Math.PI) * 0.045 : 0;
        prizePos.y += slipLift;
        prizeRot.z = u3 < 0.22 ? 0.22 : 0;
        this.labTestOutcome = 'scam';
      } else if (wildSwing) {
        // Wild BK swing knocks prize sideways off-target
        st.cordLen = lerp(dropCord, 0.05, smoothstep(clamp(u3 * 1.5, 0, 1)));
        st.swingZ = Math.sin(u3 * Math.PI * 3.0) * 0.42 * (1 - u3);
        st.open = 0.35;
        var nudge = smoothstep(clamp(u3 * 2.2, 0, 1));
        prizePos.x += nudge * 0.09;
        prizeRot.z = -nudge * 0.55;
        this.labTestOutcome = 'wild';
      } else if (this.labVoltMode === 'doll') {
        // Doll/BigDoll carry to chute!
        if (u3 < 0.35) {
          st.cordLen = lerp(dropCord, 0.05, smoothstep(u3 / 0.35));
          st.open = 0.18;
          this._updateClawVisuals();
          this.getClawTipWorldPos(prizePos);
          prizePos.y -= 0.08;
        } else if (u3 < 0.72) {
          var uc = (u3 - 0.35) / 0.37;
          st.gx = lerp(0.14, -0.26, smoothstep(uc));
          st.gz = lerp(0.14, 0.25, smoothstep(uc));
          st.cordLen = 0.05;
          st.open = 0.18;
          this._updateClawVisuals();
          this.getClawTipWorldPos(prizePos);
          prizePos.y -= 0.08;
        } else {
          var ud = clamp((u3 - 0.72) / 0.25, 0, 1);
          st.gx = -0.26;
          st.gz = 0.25;
          st.open = lerp(0.18, 0.90, clamp(ud * 3, 0, 1));
          prizePos.set(-0.26, lerp(1.24, 0.58, ud * ud), 0.25);
          if (ud > 0.72 && this.sparkleActive <= 0) this._triggerWinSparkles();
        }
        this.labTestOutcome = hitsBase ? 'win_base_warn' : 'win_carry';
      } else {
        // Figure Mode: Taiwan Catcher ALWAYS tosses OPPOSITE to the chute (+X, -Z inward) scaled by BC Pull Power!
        if (u3 < 0.38) {
          var ul = u3 / 0.38;
          st.cordLen = lerp(dropCord, 0.05, smoothstep(ul));
          st.swingZ = lerp(0.08, lerp(0.04, 0.42, this.labBC / 5.0), smoothstep(ul));
          st.swingX = lerp(0, -lerp(0.02, 0.12, this.labBC / 5.0), smoothstep(ul));
          st.open = 0.18;
          this._updateClawVisuals();
          this.getClawTipWorldPos(prizePos);
          prizePos.y -= 0.08;
        } else {
          var uf = clamp((u3 - 0.38) / 0.50, 0, 1);
          var reach = lerp(0.02, 0.28, this.labBC / 5.0);
          var endX = 0.14 + reach;
          var endZ = lerp(0.14, -0.14, this.labBC / 5.0);
          st.gx = lerp(0.14, -0.12, smoothstep(uf));
          st.cordLen = 0.05;
          st.swingZ = lerp(0.32, 0, smoothstep(uf));
          st.swingX = 0;
          st.open = lerp(0.18, 0.90, clamp(uf * 3, 0, 1));

          var pStart = new THREE.Vector3(0.18, 1.30, 0.12);
          var pEnd = new THREE.Vector3(clamp(endX, 0.14, 0.40), 1.14, clamp(endZ, -0.18, 0.14));
          prizePos.lerpVectors(pStart, pEnd, uf);
          prizePos.y += Math.sin(uf * Math.PI) * lerp(0.06, 0.26, this.labBC / 5.0);
          prizeRot.set(-uf * 1.8, -0.25 + uf * 1.2, uf * 2.6);

          if (hitsBase) {
            this.labTestOutcome = 'toss_base_warn';
          } else if (this.labBC <= 0.5) {
            this.labTestOutcome = 'toss_none';
          } else if (this.labBC >= 4.0) {
            this.labTestOutcome = 'toss_back_strong';
          } else {
            this.labTestOutcome = 'toss_back_ok';
          }
        }
      }
    } else {
      // Finish hold
      st.open = 0.80;
    }

    this._updateClawVisuals();
    this.activePrizeAnchor.position.copy(prizePos);
    this.activePrizeAnchor.rotation.copy(prizeRot);

    if (norm >= 1.0) {
      this.labTesting = false;
      if (this.callbacks.onLabTestComplete) {
        this.callbacks.onLabTestComplete(this.labTestOutcome);
      }
    }
  };

  // --------------------------------------------------------------------------
  // 3D-to-2D Projected Callout Pins
  // --------------------------------------------------------------------------
  CatcherScene.prototype.setCalloutDefs = function (defs) {
    this.pinDefs = defs || [];
    // Sync DOM nodes cleanly
    var existing = {};
    for (var i = 0; i < this.pinDefs.length; i++) {
      var d = this.pinDefs[i];
      existing[d.id] = true;
      var el = this.pinElements[d.id];
      if (!el) {
        el = document.createElement('div');
        el.className = 'pin-callout';
        el.innerHTML = '<span class="pin-dot"></span><span class="pin-txt"></span>';
        this.calloutLayer.appendChild(el);
        this.pinElements[d.id] = el;
      }
      el.className = 'pin-callout ' + (d.style || 'pin-gold') + (d.dimmed ? ' dimmed' : '');
      el.querySelector('.pin-txt').textContent = d.text;
    }
    // Remove stale pins
    Object.keys(this.pinElements).forEach(function (id) {
      if (!existing[id]) {
        this.calloutLayer.removeChild(this.pinElements[id]);
        delete this.pinElements[id];
      }
    }, this);
  };

  CatcherScene.prototype._getAnchorWorldPos = function (anchorKey) {
    var v = new THREE.Vector3();
    switch (anchorKey) {
      case 'stage1': v.set(-0.04, 1.37, 0.22); break;
      case 'stage2': v.set(0.20, 1.24, 0.16); break;
      case 'stage3':
        if (this.techVoltMode === 'skill') v.set(-0.08, 1.44, 0.22);
        else v.set(0.28, 1.58, 0.02);
        break;
      case 'chute':  v.set(-0.26, 0.92, 0.28); break;
      case 'claw':   this.getClawTipWorldPos(v); v.y += 0.16; return v;
      case 'pointA': v.copy(this.plushA.position); v.y += 0.22; break;
      case 'pointB': v.copy(this.plushB.position); v.y += 0.22; break;
      case 'pointC': v.copy(this.plushC.position); v.y += 0.22; break;
      case 'tossGap': v.set(-0.26, 1.02, 0.26); break;
      case 'barrierTop':
        v.set(-0.07, 0.98 + this.barrierRatio * 0.20 + 0.05, 0.43);
        break;
      case 'slopeArrow': v.set(0.26, 1.56, -0.22); break;
      case 'baseLayer': v.set(0.18, 1.07, 0.08); break;
      case 'fillerBox': v.set(0.03, 1.18, -0.24); break;
      case 'depthLaser':
        v.set(0.36, this.depthLaserGroup.position.y + 0.03, 0.34);
        break;
      case 'labToss':
        if (this.labVoltMode === 'figure') v.set(0.26, 1.56, 0.04);
        else v.set(-0.08, 1.58, 0.20);
        break;
      // 5 Goods Display Anchors
      case 'snackMound': v.set(0.18, 1.44, -0.06); break;
      case 'drinkFlat':  v.set(0.16, 1.24, 0.22); break;
      case 'drinkStop':  v.set(0.02, 1.38, -0.34); break;
      case 'boxGrip':    v.set(0.13, 1.27, 0.14); break;
      case 'bigBagWrap': v.set(0.14, 1.31, 0.15); break;
      default:
        v.set(0, 1.3, 0);
    }
    this.cabinetGroup.updateMatrixWorld(true);
    this.cabinetGroup.localToWorld(v);
    return v;
  };

  CatcherScene.prototype.setLabelsVisible = function (visible) {
    this.labelsVisible = !!visible;
    this.calloutLayer.style.display = this.labelsVisible ? '' : 'none';
  };

  CatcherScene.prototype._updateCallouts = function () {
    if (!this.labelsVisible || !this.pinDefs.length) return;
    var w = this.canvas.clientWidth;
    var h = this.canvas.clientHeight;
    if (!w || !h) return;

    for (var i = 0; i < this.pinDefs.length; i++) {
      var def = this.pinDefs[i];
      var el = this.pinElements[def.id];
      if (!el) continue;

      var wp = this._getAnchorWorldPos(def.anchor);
      wp.project(this.camera);

      // Hide if behind camera or outside bounds
      if (wp.z > 1 || wp.z < -1 || wp.x < -1.05 || wp.x > 1.05 || wp.y < -1.05 || wp.y > 1.05) {
        el.style.opacity = '0';
        continue;
      }

      var sx = (wp.x * 0.5 + 0.5) * w;
      var sy = (-wp.y * 0.5 + 0.5) * h;
      el.style.opacity = def.dimmed ? '0.42' : '1';
      el.style.transform = 'translate3d(' + (sx.toFixed(1)) + 'px, ' + (sy.toFixed(1)) + 'px, 0) translate(-50%, -100%)';
    }
  };

  // --------------------------------------------------------------------------
  // Camera Presets & Smooth Lerping
  // --------------------------------------------------------------------------
  var CAMERA_PRESETS = {
    default:     { pos: [1.56, 1.82, 2.16], target: [0.0, 1.18, 0.0] },
    front:       { pos: [0.0, 1.38, 2.38],  target: [0.0, 1.15, 0.0] },
    side:        { pos: [2.05, 1.36, 0.32], target: [0.0, 1.24, 0.08] },
    top:         { pos: [-0.04, 2.48, 0.56], target: [-0.04, 1.02, 0.04] },
    claw:        { pos: [0.46, 1.62, 0.92], target: [0.06, 1.44, 0.14] },
    drinkSide:   { pos: [1.44, 1.62, 1.62], target: [0.02, 1.18, -0.08] },
    goodsDetail: { pos: [0.68, 1.52, 1.08], target: [0.12, 1.21, 0.12] }
  };

  CatcherScene.prototype.setCameraPreset = function (name, instant) {
    var p = CAMERA_PRESETS[name] || CAMERA_PRESETS.default;
    if (instant) {
      this.camera.position.set(p.pos[0], p.pos[1], p.pos[2]);
      this.controls.target.set(p.target[0], p.target[1], p.target[2]);
      this.controls.update();
      this.camAnim = null;
      return;
    }
    this.camAnim = {
      t: 0,
      dur: 0.72,
      fromPos: this.camera.position.clone(),
      toPos: new THREE.Vector3(p.pos[0], p.pos[1], p.pos[2]),
      fromTgt: this.controls.target.clone(),
      toTgt: new THREE.Vector3(p.target[0], p.target[1], p.target[2])
    };
  };

  // --------------------------------------------------------------------------
  // Public API Called by app.js
  // --------------------------------------------------------------------------
  CatcherScene.prototype.setMode = function (mode) {
    if (this.popAnim) {
      this.popAnim.group.position.y = 0;
      this.popAnim = null;
    }
    this.mode = mode;
    this.labTesting = false;
    this._syncSceneVisibility();
  };

  CatcherScene.prototype.setGlassVisible = function (visible) {
    this.glassVisible = visible;
    this.glassGroup.visible = visible;
  };

  CatcherScene.prototype.setAutoSpin = function (enabled) {
    this.autoSpin = enabled;
    this.controls.autoRotate = enabled;
    this.controls.autoRotateSpeed = 1.4;
  };

  // Tab 1 Controls
  CatcherScene.prototype.setTechPlaying = function (playing) { this.techPlaying = playing; };
  CatcherScene.prototype.setTechSpeed = function (spd) { this.techSpeed = spd; };
  CatcherScene.prototype.setTechVoltMode = function (mode) {
    this.techVoltMode = mode;
    this.techTime = 0;
    this._syncSceneVisibility();
  };
  CatcherScene.prototype.jumpTechStage = function (stageNum) {
    var starts = { 1: 0.02, 2: 0.37, 3: 0.54 };
    this.techTime = (starts[stageNum] || 0) * this.techCycleDuration;
    this.techPlaying = true;
  };
  CatcherScene.prototype.replayTech = function () {
    this.techTime = 0;
    this.techPlaying = true;
  };

  // Tab 2 SOP & 5-Goods Display Controls
  CatcherScene.prototype.setSopGoodsType = function (type) {
    if (this.popAnim) {
      this.popAnim.group.position.y = 0;
      this.popAnim = null;
    }
    this.sopGoodsType = type || 'plush';

    // Auto-select authentic JS rubber tip sleeves for each goods category
    if (this.sopGoodsType === 'snack' || this.sopGoodsType === 'bigbag') {
      this.setRubberSleeve('white');
    } else if (this.sopGoodsType === 'drink' || this.sopGoodsType === 'box') {
      this.setRubberSleeve('black');
    }

    this._syncSceneVisibility();

    // Smooth vertical drop-in reveal for the selected non-plush goods group
    var grpMap = {
      snack: this.goodsSnackGroup,
      drink: this.goodsDrinkGroup,
      box: this.goodsBoxGroup,
      bigbag: this.goodsBigBagGroup
    };
    var g = grpMap[this.sopGoodsType];
    if (g) {
      g.position.y = 0.18;
      this.popAnim = { group: g, t: 0, dur: 0.45 };
    }
  };

  CatcherScene.prototype.setSopStep = function (step) {
    if (this.popAnim) {
      this.popAnim.group.position.y = 0;
      this.popAnim = null;
    }
    this.sopStep = clamp(step, 1, 7);
    this._syncSceneVisibility();
    // Smooth vertical drop-in entrance for the newly revealed SOP layer
    var targetGrp = [
      null, null, this.fillerPlushGroup, this.baseLayerGroup,
      this.perimeterGroup, this.chuteEdgeGroup, null, this.cornerSlopeGroup
    ][this.sopStep];
    if (targetGrp) {
      targetGrp.position.y = 0.22;
      this.popAnim = { group: targetGrp, t: 0, dur: 0.48 };
    }
  };

  CatcherScene.prototype.setRubberSleeve = function (color) {
    this.rubberSleeve = color;
    if (color === 'white') {
      this.sleeveMat.color.setHex(0xf1f5f9);
      this.sleeveMat.roughness = 0.52;
    } else {
      this.sleeveMat.color.setHex(0x1b1e24);
      this.sleeveMat.roughness = 0.78;
    }
  };

  CatcherScene.prototype.setChuteGap = function (norm01) {
    this.chuteGap = clamp(norm01, 0, 1);
    this._applyChuteGap();
  };

  CatcherScene.prototype.setBarrierRatio = function (ratio) {
    this.barrierRatio = clamp(ratio, 0.30, 0.85);
    this._applyBarrierHeight();
  };

  // Tab 3 Lab Controls
  CatcherScene.prototype.setLabParams = function (params) {
    if (params.preset !== undefined) this.labPreset = params.preset;
    if (params.voltMode !== undefined) this.labVoltMode = params.voltMode;
    if (params.strongV !== undefined) this.labStrongV = params.strongV;
    if (params.midV1 !== undefined) this.labMidV1 = params.midV1;
    if (params.bk !== undefined) this.labBK = params.bk;
    if (params.bm !== undefined) this.labBM = params.bm;
    if (params.bc !== undefined) this.labBC = params.bc;

    if (params.preset === 'snack') this.setRubberSleeve('white');
    else if (params.preset === 'plush') this.setRubberSleeve('black');

    this._syncSceneVisibility();
    this._updateLabVisualGuides();
  };

  CatcherScene.prototype.triggerLabTestDrop = function () {
    this.labTesting = true;
    this.labTestT = 0;
    this.labTestOutcome = null;
    this.clawState.gx = 0.14;
    this.clawState.gz = 0.14;
    this.clawState.cordLen = 0.05;
    this.clawState.swingX = 0;
    this.clawState.swingZ = 0;
    this.clawState.open = 0.85;
    this.heroRestPos.set(0.14, this.labPreset === 'snack' ? 1.04 : 1.08, 0.14);
    this.activePrizeAnchor.position.copy(this.heroRestPos);
    this._updateClawVisuals();
  };

  // --------------------------------------------------------------------------
  // Resize & Main Animation Loop
  // --------------------------------------------------------------------------
  CatcherScene.prototype._bindResize = function () {
    var self = this;
    function onResize() {
      var parent = self.canvas.parentElement;
      if (!parent) return;
      var w = parent.clientWidth;
      var h = parent.clientHeight;
      if (w <= 0 || h <= 0) return;
      self.camera.aspect = w / h;
      self.camera.updateProjectionMatrix();
      self.renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', onResize);
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(onResize);
      ro.observe(this.canvas.parentElement);
    }
    onResize();
  };

  CatcherScene.prototype._animate = function () {
    var self = this;
    function loop() {
      requestAnimationFrame(loop);
      var dt = Math.min(self.clock.getDelta(), 0.05);
      self.elapsed += dt;

      // Subtle arcade RGB joystick glow cycling
      if (self.joyBallMat) {
        var hue = (self.elapsed * 0.14) % 1;
        self.joyBallMat.color.setHSL(hue, 0.92, 0.58);
        self.joyBallMat.emissive.setHSL(hue, 0.95, 0.52);
      }

      // Subtle PRIZE OUT neon pulse
      if (self.prizeOutLight) {
        self.prizeOutLight.intensity = 0.92 + Math.sin(self.elapsed * 3.2) * 0.12;
      }

      // Smooth camera transition
      if (self.camAnim) {
        self.camAnim.t += dt / self.camAnim.dur;
        var k = easeOutCubic(self.camAnim.t);
        self.camera.position.lerpVectors(self.camAnim.fromPos, self.camAnim.toPos, k);
        self.controls.target.lerpVectors(self.camAnim.fromTgt, self.camAnim.toTgt, k);
        if (self.camAnim.t >= 1) self.camAnim = null;
      }

      // Drop-in animation for newly revealed SOP layers
      if (self.popAnim) {
        self.popAnim.t += dt / self.popAnim.dur;
        var dropK = easeOutCubic(self.popAnim.t);
        self.popAnim.group.position.y = lerp(0.22, 0, dropK);
        if (self.popAnim.t >= 1) {
          self.popAnim.group.position.y = 0;
          self.popAnim = null;
        }
      }

      // Mode-specific motion
      if (self.mode === 'technique') {
        self._updateTechniqueAnimation(dt);
      } else if (self.mode === 'sop') {
        if (self.sopGoodsType === 'plush' && self.sopStep === 1) {
          // Gentle demo breathing of JS claw prongs on Step 1
          self.clawState.open = 0.45 + Math.sin(self.elapsed * 2.2) * 0.35;
          self.clawState.swingZ = Math.sin(self.elapsed * 1.4) * 0.08;
          self._updateClawVisuals();
        } else if (self.sopGoodsType === 'box') {
          // Live 3-prong edge grip-check breathing on angled Hero Box!
          var bPulse = 0.5 + 0.5 * Math.sin(self.elapsed * 2.1);
          self.clawState.open = lerp(0.26, 0.58, bPulse);
          self.clawState.cordLen = lerp(0.204, 0.192, bPulse);
          self.clawState.swingZ = 0;
          self._updateClawVisuals();
        } else if (self.sopGoodsType === 'bigbag') {
          // Live wide-spread full-pack grab-check breathing on Hero Jumbo 5-Pack!
          var gPulse = 0.5 + 0.5 * Math.sin(self.elapsed * 1.9);
          self.clawState.open = lerp(0.42, 0.90, gPulse);
          self.clawState.cordLen = lerp(0.192, 0.172, gPulse);
          self.clawState.swingZ = 0;
          self._updateClawVisuals();
        }
      } else if (self.mode === 'lab') {
        if (self.labTesting) {
          self._updateLabTestDrop(dt);
        } else {
          // Subtle live pendulum sway preview reflecting BK Down Time
          var amp = lerp(0.05, 0.38, (self.labBK - 1) / 9);
          self.clawState.swingZ = Math.sin(self.elapsed * 2.5) * amp;
          self._updateClawVisuals();
        }
        // Pulse laser plane when hitting decorative base
        if (self.labBM >= 80) {
          self.depthPlaneMat.opacity = 0.24 + Math.sin(self.elapsed * 8.0) * 0.14;
        }
      }

      self._updateSparkles(dt);
      self.controls.update();

      // Automatic X-Ray Roof Cutaway when looking down from top (Step 3 / Step 5 A-B-C view!)
      if (self.canopyGroup) {
        var topCutaway = self.camera.position.y > 2.12;
        self.canopyGroup.visible = !topCutaway;
        if (self.gantryBridge) {
          self.gantryBridge.visible = !(topCutaway && self.mode === 'sop');
        }
      }

      self.renderer.render(self.scene, self.camera);
      self._updateCallouts();
    }
    loop();
  };

  global.CatcherScene = CatcherScene;
})(window);
