/*
 * The buddies, drawn as inline SVG.
 * Every buddy shares the same face parts (eyes, mouths, cheeks, sparkles);
 * CSS shows or hides them depending on the mood class on the wrapper.
 *
 *   MG.characters.render(el, 'narwhal');
 *   MG.characters.setMood(el, 'happy');   // 'neutral' | 'happy' | 'oops' | 'party'
 */
window.MG = window.MG || {};

MG.characters = (function () {
  'use strict';

  var INK = '#3b2a4a';

  var NAMES = { unicorn: 'Unicorn', penguin: 'Penguin', narwhal: 'Narwhal', phoenix: 'Phoenix', dino: 'Dino', dragon: 'Dragon' };

  // Face parts, positioned per character.
  function face(p) {
    var lx = 100 - p.eyeDx, rx = 100 + p.eyeDx, ey = p.eyeY, my = p.mouthY;
    return '' +
      // cheeks
      '<g class="cheeks" fill="#ff9fbf" opacity="0.65">' +
        '<ellipse cx="' + (100 - p.cheekDx) + '" cy="' + p.cheekY + '" rx="10" ry="6"/>' +
        '<ellipse cx="' + (100 + p.cheekDx) + '" cy="' + p.cheekY + '" rx="10" ry="6"/>' +
      '</g>' +
      // open eyes (blink by squashing this group)
      '<g class="eyes-open">' +
        '<circle cx="' + lx + '" cy="' + ey + '" r="9" fill="' + INK + '"/>' +
        '<circle cx="' + rx + '" cy="' + ey + '" r="9" fill="' + INK + '"/>' +
        '<circle cx="' + (lx + 3) + '" cy="' + (ey - 3) + '" r="3.2" fill="#fff"/>' +
        '<circle cx="' + (rx + 3) + '" cy="' + (ey - 3) + '" r="3.2" fill="#fff"/>' +
      '</g>' +
      // happy eyes ^ ^
      '<g class="eyes-happy" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round">' +
        '<path d="M' + (lx - 9) + ',' + (ey + 3) + ' Q' + lx + ',' + (ey - 10) + ' ' + (lx + 9) + ',' + (ey + 3) + '"/>' +
        '<path d="M' + (rx - 9) + ',' + (ey + 3) + ' Q' + rx + ',' + (ey - 10) + ' ' + (rx + 9) + ',' + (ey + 3) + '"/>' +
      '</g>' +
      // mouths
      '<path class="mouth-neutral" d="M' + (100 - 9) + ',' + my + ' Q100,' + (my + 7) + ' ' + (100 + 9) + ',' + my + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<g class="mouth-smile">' +
        '<path d="M' + (100 - 14) + ',' + (my - 2) + ' Q100,' + (my + 22) + ' ' + (100 + 14) + ',' + (my - 2) + ' Z" fill="' + INK + '"/>' +
        '<path d="M' + (100 - 7) + ',' + (my + 8) + ' Q100,' + (my + 2) + ' ' + (100 + 7) + ',' + (my + 8) + ' Q100,' + (my + 15) + ' ' + (100 - 7) + ',' + (my + 8) + ' Z" fill="#ff7a9c"/>' +
      '</g>' +
      '<ellipse class="mouth-oops" cx="100" cy="' + (my + 3) + '" rx="6" ry="7" fill="' + INK + '"/>';
  }

  function sparkles() {
    function star(x, y, s, c) {
      // Position on the outer <g>, so the CSS twinkle animation on the <path> doesn't override it.
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path fill="' + c + '" ' +
        'd="M0,-10 L2.5,-2.5 L10,0 L2.5,2.5 L0,10 L-2.5,2.5 L-10,0 L-2.5,-2.5 Z"/></g>';
    }
    return '<g class="sparkles">' +
      star(24, 40, 1.3, '#ffd23f') + star(178, 52, 1.1, '#ff8ccf') +
      star(14, 120, 0.9, '#7ad7f0') + star(188, 132, 1.4, '#ffd23f') +
      star(40, 186, 0.8, '#b18cff') + star(166, 188, 1.0, '#7ee0a8') +
    '</g>';
  }

  // A 4-pointed star centred on (x, y).
  function starShape(x, y, s, c) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '" ' +
      'd="M0,-10 L2.5,-2.5 L10,0 L2.5,2.5 L0,10 L-2.5,2.5 L-10,0 L-2.5,-2.5 Z"/>';
  }

  // ---- Extra pieces for each buddy's "right answer" animation (shown only when happy; see styles.css) ----

  // Unicorn: a burst of rainbow magic from the tip of the horn (100, 8).
  function unicornMagic() {
    var colors = ['#ff8ccf', '#ffd23f', '#7ad7f0', '#b18cff', '#7ee0a8', '#ffa53a', '#ff6fae'];
    var dirs = [[-60, -2], [-46, -30], [-20, -46], [6, -50], [32, -42], [54, -22], [64, 4]];
    var rays = '';
    for (var i = 0; i < 8; i++) {
      var ang = i * Math.PI / 4;
      rays += '<line x1="' + (100 + Math.cos(ang) * 11).toFixed(1) + '" y1="' + (8 + Math.sin(ang) * 11).toFixed(1) +
        '" x2="' + (100 + Math.cos(ang) * 22).toFixed(1) + '" y2="' + (8 + Math.sin(ang) * 22).toFixed(1) +
        '" stroke="' + colors[i % colors.length] + '"/>';
    }
    var stars = dirs.map(function (d, i) {
      return '<g class="m-star" style="--dx:' + d[0] + 'px;--dy:' + d[1] + 'px">' + starShape(100, 8, 0.75, colors[i]) + '</g>';
    }).join('');
    return '<g class="magic">' +
      '<circle class="m-glow" cx="100" cy="8" r="8" fill="#fffbe0"/>' +
      '<circle class="m-ring" cx="100" cy="8" r="10" fill="none" stroke="#fff3a0" stroke-width="3"/>' +
      '<g class="m-rays" stroke-width="3.5" stroke-linecap="round">' + rays + '</g>' +
      stars +
    '</g>';
  }

  // Penguin: an ice cube to hop onto (drawn behind the penguin).
  var ICE_CUBE =
    '<g class="ice-cube">' +
      '<path d="M140,158 L152,148 L152,186 L140,196 Z" fill="#9fd8f2" stroke="#7fc4e6" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="60" y="158" width="80" height="38" rx="3" fill="#c4ecfc" stroke="#7fc4e6" stroke-width="2"/>' +
      '<path d="M60,158 L72,148 L152,148 L140,158 Z" fill="#effbff" stroke="#7fc4e6" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M67,166 L67,186 M74,164 L82,164" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M146,160 L146,174" stroke="#e6f8ff" stroke-width="2.5" stroke-linecap="round"/>' +
    '</g>';

  // Dino: a tiny village. It gets a stomp next to it, and bounces happily (nobody is hurt).
  function house(x, y, s, wall, roof) {
    return '<g class="house"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="-8" y="-12" width="16" height="12" fill="' + wall + '" stroke="#8a7560" stroke-width="1"/>' +
      '<path d="M-10.5,-11.5 L0,-21 L10.5,-11.5 Z" fill="' + roof + '" stroke="#8a7560" stroke-width="1" stroke-linejoin="round"/>' +
      '<rect x="-2.2" y="-7" width="4.4" height="7" fill="#a0704a"/>' +
      '<rect x="3.2" y="-10" width="3.2" height="3.2" fill="#ffe680"/>' +
      '<rect x="-6.4" y="-10" width="3.2" height="3.2" fill="#ffe680"/>' +
    '</g></g>';
  }
  function tree(x, y, s) {
    return '<g class="house"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="-1.5" y="-6" width="3" height="6" fill="#a0704a"/>' +
      '<circle cx="0" cy="-11" r="7" fill="#4fb860"/>' +
    '</g></g>';
  }
  var VILLAGE_GROUND = '<ellipse class="ground" cx="100" cy="194" rx="98" ry="7" fill="#bfe8a6"/>';
  var VILLAGE =
    '<g class="village">' +
      tree(5, 196, 1.05) + house(26, 199, 1.5, '#fff3d6', '#ff8a65') + house(51, 193, 1.1, '#e6f4ff', '#6fa8ff') +
      house(149, 193, 1.1, '#ffe6f2', '#b18cff') + house(174, 199, 1.5, '#fff3d6', '#ffb547') + tree(196, 196, 0.95) +
    '</g>' +
    '<g class="dust">' +
      '<circle class="puff" style="--dx:-16px" cx="62" cy="188" r="9" fill="#ece0c4"/>' +
      '<circle class="puff" style="--dx:-8px" cx="72" cy="194" r="7" fill="#f5eedc"/>' +
      '<circle class="puff" style="--dx:16px" cx="138" cy="188" r="9" fill="#ece0c4"/>' +
      '<circle class="puff" style="--dx:8px" cx="128" cy="194" r="7" fill="#f5eedc"/>' +
    '</g>';

  // Narwhal: water in front of the body, plus a splash for the landing.
  var WATER =
    '<g class="water">' +
      '<path d="M0,170 Q12,163 25,170 T50,170 T75,170 T100,170 T125,170 T150,170 T175,170 T200,170 L200,204 L0,204 Z" fill="#5fb3ea" opacity=".9"/>' +
      '<path d="M0,180 Q12,174 25,180 T50,180 T75,180 T100,180 T125,180 T150,180 T175,180 T200,180 L200,204 L0,204 Z" fill="#3f9bdc" opacity=".9"/>' +
      '<path d="M18,186 L34,186 M120,192 L140,192 M70,197 L82,197" stroke="#bfe6ff" stroke-width="2.5" stroke-linecap="round"/>' +
    '</g>' +
    '<g class="splash">' +
      '<ellipse class="ripple" cx="100" cy="172" rx="40" ry="6" fill="none" stroke="#e6f6ff" stroke-width="3"/>' +
      [[-46, -34], [-30, -50], [-12, -60], [10, -62], [28, -52], [46, -36], [-58, -16], [58, -18]].map(function (d, i) {
        return '<g class="drop" style="--dx:' + d[0] + 'px;--dy:' + d[1] + 'px">' +
          '<ellipse cx="' + (100 + (i % 2 ? 8 : -8)) + '" cy="168" rx="' + (i % 3 ? 4 : 5.5) + '" ry="' + (i % 3 ? 5.5 : 7) + '" fill="#a9dcff" stroke="#e6f6ff" stroke-width="1.5"/></g>';
      }).join('') +
    '</g>';

  // Scene pieces drawn behind / in front of each buddy's body (they don't move with it).
  var SCENE_BACK = { penguin: ICE_CUBE, dino: VILLAGE_GROUND };
  // Phoenix: embers that float up from below.
  var EMBERS =
    '<g class="rising-embers">' +
      [[36, 160, 5, '#ffb12b', -80], [56, 180, 4, '#ff5a3c', -100], [80, 172, 4.5, '#ffd23f', -90],
       [122, 176, 4, '#ff8a3d', -105], [146, 164, 5, '#ffb12b', -85], [166, 178, 4, '#ffd23f', -95]].map(function (e) {
        return '<circle class="r-ember" style="--rise:' + e[4] + 'px" cx="' + e[0] + '" cy="' + e[1] + '" r="' + e[2] + '" fill="' + e[3] + '"/>';
      }).join('') +
    '</g>';

  var SCENE_FRONT = { dino: VILLAGE, narwhal: WATER, phoenix: EMBERS };

  var BODIES = {
    unicorn:
      // mane at the back
      '<g>' +
        '<circle cx="52" cy="78" r="20" fill="#ff9fd0"/><circle cx="44" cy="104" r="18" fill="#ffd96b"/>' +
        '<circle cx="46" cy="130" r="16" fill="#8fe3c0"/><circle cx="56" cy="152" r="14" fill="#9fc8ff"/>' +
        '<circle cx="150" cy="78" r="18" fill="#c9a8ff"/><circle cx="158" cy="104" r="15" fill="#ff9fd0"/>' +
      '</g>' +
      // ears
      '<path d="M58,70 L52,30 L84,56 Z" fill="#fff" stroke="#d9c8f0" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M142,70 L148,30 L116,56 Z" fill="#fff" stroke="#d9c8f0" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M62,62 L58,40 L76,55 Z" fill="#ffc6e0"/><path d="M138,62 L142,40 L124,55 Z" fill="#ffc6e0"/>' +
      // head
      '<ellipse cx="100" cy="112" rx="58" ry="56" fill="#fff" stroke="#d9c8f0" stroke-width="3"/>' +
      // snout
      '<ellipse cx="100" cy="146" rx="36" ry="22" fill="#ffe6f2"/>' +
      '<ellipse cx="88" cy="140" rx="3" ry="4" fill="#e6a8c6"/><ellipse cx="112" cy="140" rx="3" ry="4" fill="#e6a8c6"/>' +
      // forelock
      '<circle cx="84" cy="62" r="13" fill="#ff9fd0"/><circle cx="100" cy="58" r="12" fill="#ffd96b"/><circle cx="116" cy="62" r="13" fill="#c9a8ff"/>' +
      // horn
      '<path d="M100,8 L88,52 L112,52 Z" fill="#ffd23f" stroke="#e8a900" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M92,40 L108,34 M94,28 L105,24" stroke="#e8a900" stroke-width="2.5" stroke-linecap="round"/>' +
      face({ eyeDx: 24, eyeY: 104, cheekDx: 40, cheekY: 124, mouthY: 152 }) +
      unicornMagic(),

    penguin:
      // feet
      '<ellipse cx="78" cy="188" rx="16" ry="8" fill="#ffa53a"/><ellipse cx="122" cy="188" rx="16" ry="8" fill="#ffa53a"/>' +
      // flippers
      '<ellipse cx="38" cy="128" rx="13" ry="34" transform="rotate(18 38 128)" fill="#2b3a67"/>' +
      '<ellipse cx="162" cy="128" rx="13" ry="34" transform="rotate(-18 162 128)" fill="#2b3a67"/>' +
      // body
      '<ellipse cx="100" cy="112" rx="64" ry="76" fill="#2b3a67"/>' +
      // white face + belly
      '<path d="M100,70 C78,48 44,62 48,98 C50,118 56,138 60,150 C68,178 132,178 140,150 C144,138 150,118 152,98 C156,62 122,48 100,70 Z" fill="#fff"/>' +
      // beak
      '<path d="M88,112 L112,112 L100,126 Z" fill="#ffa53a" stroke="#e8851a" stroke-width="2" stroke-linejoin="round"/>' +
      // little hat tuft
      '<path d="M96,38 Q100,24 108,34" fill="none" stroke="#2b3a67" stroke-width="6" stroke-linecap="round"/>' +
      face({ eyeDx: 24, eyeY: 96, cheekDx: 38, cheekY: 116, mouthY: 136 }),

    narwhal:
      // tail
      '<path d="M160,140 Q186,128 190,104 Q178,114 170,112 Q182,98 178,80 Q166,104 150,120 Z" fill="#6fb6e8"/>' +
      // tusk
      '<path d="M108,52 L134,4 L118,56 Z" fill="#fff6dc" stroke="#e0cfa0" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M112,46 L122,40 M117,34 L126,28 M122,22 L129,18" stroke="#e0cfa0" stroke-width="2.5" stroke-linecap="round"/>' +
      // body
      '<ellipse cx="100" cy="120" rx="72" ry="62" fill="#8fd0f5"/>' +
      // belly
      '<ellipse cx="100" cy="148" rx="50" ry="32" fill="#e6f6ff"/>' +
      // spots
      '<g fill="#6fb6e8"><circle cx="64" cy="80" r="6"/><circle cx="80" cy="70" r="4"/><circle cx="140" cy="78" r="5"/><circle cx="152" cy="94" r="4"/><circle cx="56" cy="98" r="3.5"/></g>' +
      // flipper
      '<ellipse cx="48" cy="150" rx="18" ry="9" transform="rotate(-30 48 150)" fill="#6fb6e8"/>' +
      face({ eyeDx: 26, eyeY: 116, cheekDx: 42, cheekY: 134, mouthY: 140 }),

    phoenix:
      // blaze behind the phoenix: only shown when happy (see styles.css)
      '<g class="flame-aura">' +
        '<path class="aura-outer" d="M58,162 C26,128 30,92 22,64 C40,78 46,88 50,96 C48,70 54,46 66,28 C70,52 76,66 82,74 C82,52 90,30 100,8 C110,30 118,52 118,74 C124,66 130,52 134,28 C146,46 152,70 150,96 C154,88 160,78 178,64 C170,92 174,128 142,162 Z" fill="#ff4d2e"/>' +
        '<path class="aura-mid" d="M68,162 C46,130 48,104 42,84 C54,94 58,100 62,106 C62,86 68,68 76,54 C80,72 84,82 88,88 C88,72 94,54 100,38 C106,54 112,72 112,88 C116,82 120,72 124,54 C132,68 138,86 138,106 C142,100 146,94 158,84 C152,104 154,130 132,162 Z" fill="#ff9a2e"/>' +
        '<path class="aura-core" d="M74,150 C68,130 70,116 66,104 C76,112 80,118 82,122 C84,104 92,88 100,72 C108,88 116,104 118,122 C120,118 124,112 134,104 C130,116 132,130 126,150 Z" fill="#ffd23f"/>' +
      '</g>' +
      // tail flames
      '<path d="M84,168 C70,180 66,192 72,198 C80,192 88,184 94,174 Z" fill="#ff5a3c"/>' +
      '<path d="M116,168 C130,180 134,192 128,198 C120,192 112,184 106,174 Z" fill="#ff5a3c"/>' +
      '<path d="M100,172 C92,184 94,194 100,200 C106,194 108,184 100,172 Z" fill="#ffb12b"/>' +
      // wings (flame-shaped), outer red with a golden inner flame
      // (grouped so each wing can flap from its shoulder)
      '<g class="wing-l">' +
        '<path d="M52,128 C22,124 8,96 14,70 C22,88 30,92 36,92 C26,76 28,56 38,44 C42,68 54,84 66,100 Z" fill="#ff5a3c"/>' +
        '<path d="M54,120 C34,116 26,100 28,86 C36,98 44,100 50,100 C44,90 46,78 50,70 C54,86 60,96 66,104 Z" fill="#ffb12b"/>' +
      '</g>' +
      '<g class="wing-r">' +
        '<path d="M148,128 C178,124 192,96 186,70 C178,88 170,92 164,92 C174,76 172,56 162,44 C158,68 146,84 134,100 Z" fill="#ff5a3c"/>' +
        '<path d="M146,120 C166,116 174,100 172,86 C164,98 156,100 150,100 C156,90 154,78 150,70 C146,86 140,96 134,104 Z" fill="#ffb12b"/>' +
      '</g>' +
      // crest flames
      '<path d="M100,62 C86,46 90,24 100,8 C110,24 114,46 100,62 Z" fill="#ff5a3c"/>' +
      '<path d="M100,60 C93,48 95,34 100,24 C105,34 107,48 100,60 Z" fill="#ffd23f"/>' +
      '<path d="M88,64 C74,56 68,40 72,26 C80,40 88,48 94,58 Z" fill="#ff8a3d"/>' +
      '<path d="M112,64 C126,56 132,40 128,26 C120,40 112,48 106,58 Z" fill="#ff8a3d"/>' +
      // body
      '<ellipse cx="100" cy="118" rx="58" ry="62" fill="#ff7a45"/>' +
      // face + belly
      '<ellipse cx="100" cy="128" rx="42" ry="46" fill="#ffe0a8"/>' +
      // belly feather marks
      '<path d="M88,156 Q92,162 96,156 M104,156 Q108,162 112,156 M96,166 Q100,172 104,166" fill="none" stroke="#f5b65e" stroke-width="2.5" stroke-linecap="round"/>' +
      // beak
      '<path d="M90,110 L110,110 L100,124 Z" fill="#ffc21a" stroke="#e09a00" stroke-width="2" stroke-linejoin="round"/>' +
      face({ eyeDx: 22, eyeY: 96, cheekDx: 34, cheekY: 114, mouthY: 136 }),

    dino:
      // tail
      '<path d="M146,160 C176,162 192,146 196,122 C184,138 170,144 148,140 Z" fill="#4fb860"/>' +
      // back spikes
      '<g fill="#ffb547" stroke="#f0962a" stroke-width="2.5" stroke-linejoin="round">' +
        '<path d="M58,82 L54,54 L78,66 Z"/>' +
        '<path d="M80,62 L86,32 L104,56 Z"/>' +
        '<path d="M106,56 L124,30 L128,62 Z"/>' +
        '<path d="M132,66 L156,52 L146,84 Z"/>' +
      '</g>' +
      // feet
      '<ellipse cx="74" cy="182" rx="18" ry="10" fill="#4fb860"/><ellipse cx="126" cy="182" rx="18" ry="10" fill="#4fb860"/>' +
      '<g fill="#fff"><circle cx="64" cy="184" r="2.5"/><circle cx="72" cy="187" r="2.5"/><circle cx="128" cy="187" r="2.5"/><circle cx="136" cy="184" r="2.5"/></g>' +
      // body
      '<ellipse cx="100" cy="118" rx="60" ry="66" fill="#6fd17c"/>' +
      // belly
      '<ellipse cx="100" cy="146" rx="38" ry="32" fill="#dcf7c8"/>' +
      '<path d="M78,140 Q100,146 122,140 M80,154 Q100,160 120,154" fill="none" stroke="#bfe8a6" stroke-width="2.5" stroke-linecap="round"/>' +
      // spots
      '<g fill="#56bd68"><circle cx="60" cy="100" r="6"/><circle cx="68" cy="84" r="3.5"/><circle cx="142" cy="96" r="5"/><circle cx="136" cy="112" r="3"/></g>' +
      // little arms
      '<ellipse cx="58" cy="140" rx="8" ry="13" transform="rotate(30 58 140)" fill="#5cc46a"/>' +
      '<ellipse cx="142" cy="140" rx="8" ry="13" transform="rotate(-30 142 140)" fill="#5cc46a"/>' +
      // nostrils
      '<circle cx="94" cy="116" r="2.2" fill="#3f9a4e"/><circle cx="106" cy="116" r="2.2" fill="#3f9a4e"/>' +
      face({ eyeDx: 24, eyeY: 98, cheekDx: 38, cheekY: 116, mouthY: 126 }),

    dragon:
      // bat-like wings behind the body: dark red with a lighter inner membrane
      '<path d="M64,104 L16,52 Q28,76 22,90 Q38,88 38,102 Q50,100 52,118 Q56,124 62,128 Z" fill="#c42f27" stroke="#a3241e" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M60,106 L26,68 Q32,82 30,90 Q42,90 42,100 Q52,100 54,114 Z" fill="#ff7a6b"/>' +
      '<path d="M136,104 L184,52 Q172,76 178,90 Q162,88 162,102 Q150,100 148,118 Q144,124 138,128 Z" fill="#c42f27" stroke="#a3241e" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M140,106 L174,68 Q168,82 170,90 Q158,90 158,100 Q148,100 146,114 Z" fill="#ff7a6b"/>' +
      // tail with a little flame at the tip
      '<path d="M136,154 C166,172 192,156 188,128 C180,146 164,152 140,142 Z" fill="#e5413a"/>' +
      '<path d="M188,130 C176,122 178,106 186,96 C188,108 198,112 196,124 C195,128 192,131 188,130 Z" fill="#ffb12b"/>' +
      '<path d="M189,127 C183,122 184,113 187,107 C189,114 193,117 192,123 Z" fill="#ffd23f"/>' +
      // horns
      '<path d="M76,64 C66,48 66,32 72,20 C78,34 86,46 92,58 Z" fill="#fff1c9" stroke="#e3b964" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M124,64 C134,48 134,32 128,20 C122,34 114,46 108,58 Z" fill="#fff1c9" stroke="#e3b964" stroke-width="2.5" stroke-linejoin="round"/>' +
      // little golden head spike
      '<path d="M92,58 L100,40 L108,58 Z" fill="#ffc23d" stroke="#f0962a" stroke-width="2.5" stroke-linejoin="round"/>' +
      // feet with claws
      '<ellipse cx="76" cy="184" rx="18" ry="10" fill="#c42f27"/><ellipse cx="124" cy="184" rx="18" ry="10" fill="#c42f27"/>' +
      '<g fill="#fff1c9"><circle cx="66" cy="187" r="2.5"/><circle cx="74" cy="189" r="2.5"/><circle cx="126" cy="189" r="2.5"/><circle cx="134" cy="187" r="2.5"/></g>' +
      // body
      '<ellipse cx="100" cy="118" rx="60" ry="64" fill="#ef4b3f"/>' +
      // belly with scale stripes
      '<ellipse cx="100" cy="152" rx="38" ry="28" fill="#ffd98a"/>' +
      '<path d="M76,146 Q100,152 124,146 M80,160 Q100,166 120,160 M88,172 Q100,176 112,172" fill="none" stroke="#f2b955" stroke-width="2.5" stroke-linecap="round"/>' +
      // snout
      '<ellipse cx="100" cy="118" rx="24" ry="13" fill="#ff7d6e"/>' +
      '<ellipse cx="92" cy="114" rx="2.6" ry="3.2" fill="#b8322a"/><ellipse cx="108" cy="114" rx="2.6" ry="3.2" fill="#b8322a"/>' +
      // little arms
      '<ellipse cx="58" cy="142" rx="8" ry="13" transform="rotate(30 58 142)" fill="#d63a2f"/>' +
      '<ellipse cx="142" cy="142" rx="8" ry="13" transform="rotate(-30 142 142)" fill="#d63a2f"/>' +
      face({ eyeDx: 25, eyeY: 94, cheekDx: 38, cheekY: 114, mouthY: 128 }) +
      // fire breath: only shown (and animated) in the happy / party moods, see styles.css
      '<g class="fire-breath">' +
        '<path class="flame-outer" d="M94,138 C78,130 60,122 40,114 C46,123 36,126 20,123 C29,132 22,138 6,140 C22,145 29,151 20,160 C35,155 46,159 42,168 C58,159 78,149 94,142 Z" fill="#ff7a1f" stroke="#ffc23d" stroke-width="2" stroke-linejoin="round"/>' +
        '<path class="flame-mid" d="M94,138.5 C80,133 64,127 48,124 C53,131 45,134 34,134 C42,138 40,143 30,147 C41,148 49,151 47,157 C62,151 79,145 94,141.5 Z" fill="#ffb53a"/>' +
        '<path class="flame-core" d="M94,139 C84,136 72,133 62,133 C66,136 62,139 56,140 C62,142 66,144 64,148 C74,146 84,143 94,141 Z" fill="#fff3a8"/>' +
        '<circle class="ember" cx="14" cy="114" r="3" fill="#ffb12b"/>' +
        '<circle class="ember" cx="4" cy="152" r="2.5" fill="#ffd23f"/>' +
        '<circle class="ember" cx="28" cy="172" r="2" fill="#ff8a3d"/>' +
      '</g>'
  };

  function svg(kind) {
    return '<svg class="buddy-svg" viewBox="0 0 200 200" role="img" aria-label="' + NAMES[kind] + '">' +
      '<g class="scene scene-back">' + (SCENE_BACK[kind] || '') + '</g>' +
      '<g class="buddy-body">' + BODIES[kind] + '</g>' +
      '<g class="scene scene-front">' + (SCENE_FRONT[kind] || '') + '</g>' +
      sparkles() + '</svg>';
  }

  function render(el, kind) {
    el.innerHTML = svg(kind);
    el.dataset.kind = kind;
    setMood(el, 'neutral');
  }

  var timers = new WeakMap();

  /** Set a mood. If `ms` is given, go back to neutral afterwards. */
  function setMood(el, mood, ms) {
    el.classList.remove('mood-neutral', 'mood-happy', 'mood-oops', 'mood-party');
    void el.offsetWidth; // restart CSS animations
    el.classList.add('mood-' + mood);
    clearTimeout(timers.get(el));
    if (ms) timers.set(el, setTimeout(function () { setMood(el, 'neutral'); }, ms));
  }

  return { svg: svg, render: render, setMood: setMood, NAMES: NAMES, KINDS: ['unicorn', 'penguin', 'narwhal', 'phoenix', 'dino', 'dragon'] };
})();
