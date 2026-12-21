/* Tulsi Pujan background animation
   Add before </body>:  <script src="tulsi-animation.js" defer></script> */
(function () {
  var SETTINGS = {
    plantOpacity: 0.55,        // desktop
    plantOpacityMobile: 0.22,  // phones
    leafCount: 14              // falling leaves, 0 to turn off
  };

  var css =
    '.tulsi-scene{position:absolute;bottom:0;left:52%;width:300px;transform:translateX(-50%);' +
    'z-index:0;pointer-events:none;opacity:' + SETTINGS.plantOpacity + '}' +
    '.tulsi-scene svg{display:block;width:100%;height:auto;overflow:visible}' +
    '.tulsi-stem{transform-box:view-box;transform-origin:150px 262px;animation:tulsiSway 6s ease-in-out infinite}' +
    '.tulsi-stem.s2{animation-duration:7.5s;animation-delay:-2s}' +
    '.tulsi-stem.s3{animation-duration:5.2s;animation-delay:-1s}' +
    '.tulsi-flame{transform-box:fill-box;transform-origin:50% 100%;animation:tulsiFlame .9s ease-in-out infinite alternate}' +
    '.tulsi-glow{animation:tulsiGlow 2.4s ease-in-out infinite alternate}' +
    '.tulsi-fall{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}' +
    '.tulsi-leaf{position:absolute;top:-30px;opacity:0;animation:tulsiFall linear infinite}' +
    '@keyframes tulsiSway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}' +
    '@keyframes tulsiFlame{from{transform:scale(1,.92) rotate(-3deg)}to{transform:scale(.9,1.12) rotate(3deg)}}' +
    '@keyframes tulsiGlow{from{opacity:.45}to{opacity:.85}}' +
    '@keyframes tulsiFall{0%{transform:translate(0,0) rotate(0);opacity:0}10%,85%{opacity:.35}' +
    '50%{transform:translate(45px,55vh) rotate(180deg)}100%{transform:translate(-20px,110vh) rotate(360deg);opacity:0}}' +
    '@media (max-width:900px){.tulsi-scene{left:auto;right:-30px;transform:none;width:220px;opacity:' + SETTINGS.plantOpacityMobile + '}}' +
    '@media (prefers-reduced-motion:reduce){.tulsi-fall{display:none}.tulsi-stem,.tulsi-flame,.tulsi-glow{animation:none!important}}';

  var LEAF = 'M0 0C7-5 9-15 0-26C-9-15-7-5 0 0Z';
  var GREENS = ['#2f8f46', '#3fa557', '#57b866'];

  function leaf(x, y, angle, size, i) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')">' +
      '<path d="' + LEAF + '" fill="' + GREENS[i % 3] + '"/>' +
      '<path d="M0-2V-21" stroke="#c9efb8" stroke-width=".8" fill="none"/></g>';
  }

  // A stem is a curve from the soil to a tip, with leaf pairs and a flower spike (manjari).
  function stem(tipX, tipY, bendX, cls) {
    var out = '<g class="tulsi-stem ' + cls + '">' +
      '<path d="M150 262Q' + bendX + ' ' + ((262 + tipY) / 2) + ' ' + tipX + ' ' + tipY +
      '" stroke="#4f6b32" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    for (var i = 1; i <= 5; i++) {
      var t = i / 5.6, u = 1 - t;
      var x = u * u * 150 + 2 * u * t * bendX + t * t * tipX;
      var y = u * u * 262 + 2 * u * t * ((262 + tipY) / 2) + t * t * tipY;
      var size = 1.25 - i * 0.09;
      out += leaf(x, y, -65, size, i) + leaf(x, y, 65, size, i + 1);
    }
    out += leaf(tipX, tipY, -30, 0.7, 2) + leaf(tipX, tipY, 30, 0.7, 1);
    for (var j = 0; j < 6; j++) {
      var fy = tipY - 6 - j * 6, w = 5 - j * 0.6;
      out += '<circle cx="' + (tipX - w) + '" cy="' + fy + '" r="2.6" fill="#9b5fa8"/>' +
             '<circle cx="' + (tipX + w) + '" cy="' + (fy - 2) + '" r="2.6" fill="#b57bbd"/>';
    }
    return out + '</g>';
  }

  var svg =
    '<svg viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><radialGradient id="tulsiGlowFill"><stop offset="0" stop-color="#ffd36b"/>' +
    '<stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs>' +
    stem(92, 122, 100, 's2') + stem(212, 130, 205, 's3') +
    stem(150, 70, 138, '') + stem(118, 165, 112, 's3') + stem(188, 172, 190, 's2') +
    // Tulsi chaura (pot)
    '<path d="M92 262H208L196 282H104Z" fill="#c65a2e"/>' +
    '<rect x="86" y="254" width="128" height="12" rx="3" fill="#e0783f"/>' +
    '<path d="M108 282H192L184 372H116Z" fill="#b84e27"/>' +
    '<path d="M104 372H196L212 396H88Z" fill="#c65a2e"/>' +
    '<rect x="80" y="396" width="140" height="14" rx="3" fill="#e0783f"/>' +
    '<path d="M111 296H189M114 358H186" stroke="#ffd36b" stroke-width="3" stroke-dasharray="7 5"/>' +
    // Flower motif
    '<g fill="#ffd36b" transform="translate(150 327)">' +
    '<circle r="6"/><circle cx="0" cy="-13" r="5"/><circle cx="12" cy="-4" r="5"/>' +
    '<circle cx="8" cy="11" r="5"/><circle cx="-8" cy="11" r="5"/><circle cx="-12" cy="-4" r="5"/></g>' +
    // Diya
    '<circle class="tulsi-glow" cx="248" cy="372" r="36" fill="url(#tulsiGlowFill)"/>' +
    '<path class="tulsi-flame" d="M248 388C238 380 242 368 248 354C254 368 258 380 248 388Z" fill="#ffb020"/>' +
    '<path d="M222 388H274Q268 410 248 410Q228 410 222 388Z" fill="#d9692f"/>' +
    '</svg>';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var hero = document.querySelector('.hero') || document.body;
  var scene = document.createElement('div');
  scene.className = 'tulsi-scene';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = svg;
  hero.insertBefore(scene, hero.firstChild);

  var fall = document.createElement('div');
  fall.className = 'tulsi-fall';
  fall.setAttribute('aria-hidden', 'true');
  for (var n = 0; n < SETTINGS.leafCount; n++) {
    var el = document.createElement('span');
    var px = 12 + Math.random() * 12;
    el.className = 'tulsi-leaf';
    el.style.left = (Math.random() * 100) + '%';
    el.style.animationDuration = (11 + Math.random() * 10) + 's';
    el.style.animationDelay = (-Math.random() * 20) + 's';
    el.innerHTML = '<svg width="' + px + '" height="' + (px * 1.7) + '" viewBox="-9 -27 18 28">' +
      '<path d="' + LEAF + '" fill="' + GREENS[n % 3] + '"/></svg>';
    fall.appendChild(el);
  }
  document.body.appendChild(fall);
})();
