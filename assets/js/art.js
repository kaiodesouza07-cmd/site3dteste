/* Vértice 3D — ilustrações paramétricas (SVG autoral, sem imagens externas) */
(function () {
  "use strict";
  window.V = window.V || {};

  const palettes = [
    { bg: ["#e9e3d7", "#cec4b2"], obj: ["#2e3237", "#101214"], accent: "#d3f34a", dark: true, line: "255,255,255" },
    { bg: ["#e2dccf", "#c6bcaa"], obj: ["#f4f0e7", "#cfc7b6"], accent: "#b46442", dark: false, line: "30,28,24" },
    { bg: ["#1a1b1e", "#0b0c0d"], obj: ["#c56a42", "#7d3b24"], accent: "#d3f34a", dark: true, line: "255,255,255" },
    { bg: ["#e2e9e1", "#b8c7bb"], obj: ["#eef5ee", "#a9c3b4"], accent: "#7d9b86", dark: false, line: "30,40,32" },
    { bg: ["#1c1f22", "#0c0d0f"], obj: ["#3d4248", "#1b1f23"], accent: "#d3f34a", dark: true, line: "255,255,255" },
    { bg: ["#e9e1d2", "#cabda6"], obj: ["#8fa98f", "#5d795f"], accent: "#b46442", dark: false, line: "30,40,32" }
  ];

  let seq = 0;

  function art(kind, paletteIndex, opts) {
    const p = palettes[(paletteIndex || 0) % palettes.length];
    const id = "art" + (++seq);
    const o = opts || {};
    const spec = shape(kind || "vase", id, p, o);
    return (
      '<svg class="art-svg" viewBox="0 0 600 600" role="img" aria-label="' + escapeAttr(o.label || "Objeto impresso em 3D") + '" xmlns="http://www.w3.org/2000/svg">' +
      "<defs>" +
      '<linearGradient id="' + id + 'bg" x1="0" y1="0" x2="0.8" y2="1">' +
      '<stop offset="0" stop-color="' + p.bg[0] + '"/><stop offset="1" stop-color="' + p.bg[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'obj" x1="0.1" y1="0" x2="0.9" y2="1">' +
      '<stop offset="0" stop-color="' + p.obj[0] + '"/><stop offset="1" stop-color="' + p.obj[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'accent" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + p.accent + '"/><stop offset="1" stop-color="' + p.accent + '" stop-opacity=".45"/></linearGradient>' +
      '<radialGradient id="' + id + 'halo" cx=".5" cy=".45" r=".55">' +
      '<stop offset="0" stop-color="' + (p.dark ? "#ffffff" : "#ffffff") + '" stop-opacity=".55"/>' +
      '<stop offset=".55" stop-color="#ffffff" stop-opacity=".08"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + 'glow" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="' + p.accent + '" stop-opacity=".55"/>' +
      '<stop offset="1" stop-color="' + p.accent + '" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + id + 'soft" x="-30%" y="-30%" width="160%" height="170%">' +
      '<feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#000" flood-opacity="' + (p.dark ? ".45" : ".22") + '"/></filter>' +
      '<clipPath id="' + id + 'clip">' + spec.clip + "</clipPath>" +
      "</defs>" +
      '<rect width="600" height="600" fill="url(#' + id + 'bg)"/>' +
      '<circle cx="300" cy="290" r="240" fill="url(#' + id + 'halo)"/>' +
      '<g opacity=".5" stroke="' + (p.dark ? "#ffffff" : "#1c1c1c") + '" stroke-opacity=".14" fill="none">' +
      '<circle cx="300" cy="290" r="216"/><circle cx="300" cy="290" r="252" stroke-dasharray="2 8"/>' +
      "</g>" +
      '<ellipse cx="300" cy="500" rx="' + (spec.shadow || 150) + '" ry="24" fill="#000" opacity="' + (p.dark ? ".38" : ".16") + '"/>' +
      '<g filter="url(#' + id + 'soft)">' + spec.body + "</g>" +
      '<g clip-path="url(#' + id + 'clip)" opacity="' + (p.dark ? ".22" : ".17") + '">' + layerLines(p.line) + "</g>" +
      '<g opacity=".16" stroke="' + p.accent + '" fill="none" stroke-width="1.4">' + (spec.detail || "") + "</g>" +
      "</svg>"
    );
  }

  function layerLines(rgb) {
    let s = "";
    for (let y = 90; y < 500; y += 6) {
      s += '<line x1="120" y1="' + y + '" x2="480" y2="' + y + '" stroke="rgba(' + rgb + ',.55)" stroke-width="1"/>';
    }
    return s;
  }

  function shape(kind, id, p, o) {
    const obj = "url(#" + id + "obj)";
    const acc = "url(#" + id + "accent)";
    const glow = "url(#" + id + "glow)";
    const stroke = p.dark ? "rgba(255,255,255,.22)" : "rgba(20,22,20,.18)";
    const edge = p.dark ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.5)";

    switch (kind) {
      case "vase":
        return {
          shadow: 132,
          clip: '<path d="M262 148C252 205 208 232 196 302C183 386 246 456 300 456C354 456 417 386 404 302C392 232 348 205 338 148Z"/>',
          body:
            '<path d="M262 148C252 205 208 232 196 302C183 386 246 456 300 456C354 456 417 386 404 302C392 232 348 205 338 148Z" fill="' + obj + '"/>' +
            '<ellipse cx="300" cy="148" rx="38" ry="12" fill="' + (p.dark ? "#0a0b0c" : "#b8ae9c") + '"/>' +
            '<ellipse cx="300" cy="148" rx="38" ry="12" fill="none" stroke="' + edge + '" stroke-width="1.5"/>' +
            '<path d="M268 156C258 212 220 236 210 306C200 378 252 438 300 444" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
            '<path d="M332 156C342 212 380 236 390 306C400 378 348 438 300 444" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
            '<path d="M226 300C256 286 344 286 374 300" fill="none" stroke="' + acc + '" stroke-width="2" opacity=".65"/>' +
            '<path d="M212 356C258 342 342 342 388 356" fill="none" stroke="' + stroke + '" stroke-width="1.2" opacity=".7"/>'
        };
      case "vase2":
        return {
          shadow: 120,
          clip: '<path d="M256 178L244 306C238 396 262 456 300 456C338 456 362 396 356 306L344 178Z"/>',
          body:
            '<path d="M256 178L244 306C238 396 262 456 300 456C338 456 362 396 356 306L344 178Z" fill="' + obj + '"/>' +
            '<path d="M256 178L244 306C240 362 250 408 268 436" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
            '<path d="M276 176L267 306C264 366 272 410 286 438" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
            '<path d="M324 176L333 306C336 366 328 410 314 438" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
            '<path d="M344 178L356 306C360 362 350 408 332 436" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
            '<ellipse cx="300" cy="178" rx="44" ry="13" fill="' + (p.dark ? "#0a0b0c" : "#b8ae9c") + '"/>' +
            '<ellipse cx="300" cy="178" rx="44" ry="13" fill="none" stroke="' + edge + '" stroke-width="1.4"/>' +
            '<path d="M236 326C268 316 332 316 364 326" fill="none" stroke="' + acc + '" stroke-width="2" opacity=".55"/>'
        };
      case "lamp":
        return {
          shadow: 120,
          clip:
            '<ellipse cx="300" cy="470" rx="86" ry="18"/><rect x="292" y="300" width="16" height="166" rx="8"/>' +
            '<path d="M300 306C300 244 320 214 366 206" fill="none" stroke-width="14"/><circle cx="380" cy="318" r="88"/>',
          body:
            '<ellipse cx="300" cy="470" rx="86" ry="18" fill="' + obj + '"/>' +
            '<ellipse cx="300" cy="462" rx="86" ry="18" fill="' + obj + '"/>' +
            '<rect x="291" y="296" width="18" height="170" rx="9" fill="' + obj + '"/>' +
            '<path d="M300 304C300 246 318 218 368 210" fill="none" stroke="' + obj + '" stroke-width="14" stroke-linecap="round"/>' +
            '<circle cx="382" cy="320" r="112" fill="' + glow + '"/>' +
            '<circle cx="382" cy="320" r="84" fill="' + obj + '" opacity=".96"/>' +
            '<circle cx="382" cy="320" r="84" fill="none" stroke="' + edge + '" stroke-width="2"/>' +
            '<ellipse cx="358" cy="292" rx="30" ry="20" fill="#ffffff" opacity=".38"/>' +
            '<circle cx="382" cy="232" r="7" fill="' + p.accent + '"/>' +
            '<path d="M214 468h172" stroke="' + stroke + '" stroke-width="1.4"/>'
        };
      case "organizer":
        return {
          shadow: 165,
          clip:
            '<path d="M300 214L460 300L300 386L140 300Z"/><path d="M140 300L300 386V474L140 388Z"/><path d="M460 300L300 386V474L460 388Z"/>',
          body:
            '<path d="M300 214L460 300L300 386L140 300Z" fill="' + obj + '"/>' +
            '<path d="M140 300L300 386V474L140 388Z" fill="' + obj + '" opacity=".78"/>' +
            '<path d="M460 300L300 386V474L460 388Z" fill="' + obj + '" opacity=".92"/>' +
            '<path d="M300 214L460 300L300 386L140 300Z" fill="none" stroke="' + edge + '" stroke-width="1.6"/>' +
            '<path d="M220 258L380 344M380 258L220 344" stroke="' + stroke + '" stroke-width="1.5"/>' +
            '<path d="M262 236L420 322M338 236L180 322" stroke="' + stroke + '" stroke-width="1.2" opacity=".7"/>' +
            '<rect x="264" y="250" width="18" height="86" rx="9" transform="rotate(-18 273 293)" fill="' + acc + '"/>' +
            '<rect x="304" y="270" width="16" height="80" rx="8" transform="rotate(-18 312 310)" fill="' + (p.dark ? "#e9e4d8" : "#2b2c28") + '"/>' +
            '<path d="M300 386V474" stroke="' + edge + '" stroke-width="1.4"/>' +
            '<path d="M160 374V446M440 374V446" stroke="' + stroke + '" stroke-width="1.2" opacity=".6"/>'
        };
      case "stand":
        return {
          shadow: 130,
          clip:
            '<rect x="196" y="118" width="208" height="300" rx="28" transform="rotate(-10 300 268)"/>' +
            '<path d="M212 438L388 438L360 470L240 470Z"/><path d="M330 236L386 420L330 400Z"/>',
          body:
            '<path d="M212 436L388 436L356 472L244 472Z" fill="' + obj + '"/>' +
            '<path d="M330 244L392 424L338 406Z" fill="' + obj + '" opacity=".85"/>' +
            '<rect x="196" y="118" width="208" height="300" rx="28" transform="rotate(-10 300 268)" fill="' + obj + '"/>' +
            '<rect x="210" y="134" width="180" height="268" rx="19" transform="rotate(-10 300 268)" fill="' + (p.dark ? "#16181b" : "#23251f") + '"/>' +
            '<rect x="210" y="134" width="180" height="268" rx="19" transform="rotate(-10 300 268)" fill="none" stroke="' + edge + '" stroke-width="1.6"/>' +
            '<circle cx="384" cy="370" r="5" fill="' + p.accent + '"/>' +
            '<path d="M244 420L354 420" stroke="' + stroke + '" stroke-width="1.4"/>'
        };
      case "sculpt":
        return {
          shadow: 128,
          clip:
            '<path d="M272 424C230 424 210 392 222 358C232 330 258 318 268 292C280 260 262 226 288 194C306 172 338 170 352 194C366 218 352 244 362 270C374 300 398 318 398 352C398 400 366 424 330 424Z"/>',
          body:
            '<path d="M272 424C230 424 210 392 222 358C232 330 258 318 268 292C280 260 262 226 288 194C306 172 338 170 352 194C366 218 352 244 362 270C374 300 398 318 398 352C398 400 366 424 330 424Z" fill="' + obj + '"/>' +
            '<path d="M282 384C252 384 240 362 246 342C254 314 296 310 306 282C316 250 300 224 318 204" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
            '<path d="M350 402C372 396 386 378 384 356C380 324 344 318 336 290" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
            '<circle cx="330" cy="244" r="26" fill="' + (p.dark ? "#0a0b0c" : "#9c9281") + '" opacity=".85"/>' +
            '<circle cx="330" cy="244" r="26" fill="none" stroke="' + edge + '" stroke-width="1.4"/>' +
            '<path d="M250 366C282 354 322 358 360 372" fill="none" stroke="' + acc + '" stroke-width="1.8" opacity=".55"/>' +
            '<ellipse cx="300" cy="424" rx="66" ry="10" fill="#000" opacity=".18"/>'
        };
      case "clock":
        return {
          shadow: 140,
          clip: '<circle cx="300" cy="286" r="152"/><rect x="286" y="424" width="28" height="56" rx="8"/><ellipse cx="300" cy="480" rx="70" ry="10"/>',
          body:
            '<rect x="292" y="416" width="16" height="58" rx="8" fill="' + obj + '"/>' +
            '<ellipse cx="300" cy="478" rx="66" ry="10" fill="' + obj + '"/>' +
            '<circle cx="300" cy="286" r="152" fill="' + obj + '"/>' +
            '<circle cx="300" cy="286" r="132" fill="' + (p.dark ? "#15171a" : "#e5dfd2") + '"/>' +
            '<circle cx="300" cy="286" r="132" fill="none" stroke="' + edge + '" stroke-width="1.6"/>' +
            '<circle cx="300" cy="286" r="152" fill="none" stroke="' + edge + '" stroke-width="2"/>' +
            '<g stroke="' + (p.dark ? "rgba(255,255,255,.72)" : "rgba(30,30,26,.7)") + '" stroke-width="3" stroke-linecap="round">' +
            '<path d="M300 174v16M300 382v16M188 286h16M396 286h16"/><path d="M221 207l10 10M379 365l10 10M379 207l-10 10M221 365l-10 10" stroke-width="2"/>' +
            "</g>" +
            '<path d="M300 286V212" stroke="' + (p.dark ? "#f2f2ea" : "#20211e") + '" stroke-width="7" stroke-linecap="round"/>' +
            '<path d="M300 286L352 330" stroke="' + p.accent + '" stroke-width="5" stroke-linecap="round"/>' +
            '<circle cx="300" cy="286" r="9" fill="' + p.accent + '"/>' +
            '<circle cx="300" cy="286" r="3.5" fill="' + (p.dark ? "#101112" : "#efeadd") + '"/>'
        };
      case "planter":
        return {
          shadow: 110,
          clip:
            '<path d="M222 334L378 334L356 466C354 474 348 478 340 478H260C252 478 246 474 244 466Z"/>' +
            '<path d="M300 330C268 312 240 282 238 240C278 244 302 274 300 330Z"/>' +
            '<path d="M300 330C330 316 352 286 354 250C322 250 302 282 300 330Z"/>' +
            '<path d="M300 330C292 286 302 248 330 222C348 252 336 306 300 330Z"/>',
          body:
            '<path d="M300 332C268 310 242 282 240 238C280 242 304 276 300 332Z" fill="' + (p.dark ? "#6f8f70" : "#5d795f") + '"/>' +
            '<path d="M300 332C332 314 356 284 356 248C322 250 300 284 300 332Z" fill="' + (p.dark ? "#88a789" : "#7b957c") + '"/>' +
            '<path d="M300 332C294 286 304 250 330 224C348 254 336 306 300 332Z" fill="' + (p.dark ? "#587556" : "#6c8a6d") + '"/>' +
            '<path d="M300 332V262" stroke="' + (p.dark ? "#4d6b4e" : "#547055") + '" stroke-width="4"/>' +
            '<path d="M222 334L378 334L356 466C354 474 348 478 340 478H260C252 478 246 474 244 466Z" fill="' + obj + '"/>' +
            '<path d="M222 334L300 334L300 478H260C252 478 246 474 244 466Z" fill="#000" opacity=".08"/>' +
            '<path d="M244 334L262 478M300 334V478M356 334L338 478" stroke="' + stroke + '" stroke-width="1.6"/>' +
            '<rect x="214" y="318" width="172" height="22" rx="8" fill="' + obj + '"/>' +
            '<rect x="214" y="318" width="172" height="22" rx="8" fill="none" stroke="' + edge + '" stroke-width="1.4"/>' +
            '<path d="M232 328H368" stroke="' + stroke + '" stroke-width="1.2"/>'
        };
      case "headset":
        return {
          shadow: 112,
          clip:
            '<ellipse cx="300" cy="476" rx="92" ry="16"/><rect x="288" y="292" width="24" height="184" rx="12"/>' +
            '<path d="M300 300C300 240 258 210 204 210" fill="none" stroke-width="20" stroke-linecap="round"/>' +
            '<path d="M224 216C224 160 270 128 322 140C372 152 398 200 388 252" fill="none" stroke-width="26" stroke-linecap="round"/>' +
            '<ellipse cx="220" cy="278" rx="26" ry="46"/><ellipse cx="392" cy="278" rx="26" ry="46"/>',
          body:
            '<ellipse cx="300" cy="478" rx="92" ry="16" fill="' + obj + '"/>' +
            '<ellipse cx="300" cy="470" rx="92" ry="16" fill="' + obj + '"/>' +
            '<rect x="288" y="288" width="24" height="190" rx="12" fill="' + obj + '"/>' +
            '<path d="M300 302C300 244 262 218 208 218" fill="none" stroke="' + obj + '" stroke-width="20" stroke-linecap="round"/>' +
            '<path d="M226 214C226 162 270 134 320 146C368 158 392 204 384 252" fill="none" stroke="' + obj + '" stroke-width="28" stroke-linecap="round"/>' +
            '<ellipse cx="218" cy="272" rx="28" ry="48" fill="' + (p.dark ? "#101214" : "#2a2c27") + '"/>' +
            '<ellipse cx="218" cy="272" rx="18" ry="34" fill="' + obj + '" opacity=".5"/>' +
            '<ellipse cx="386" cy="272" rx="28" ry="48" fill="' + (p.dark ? "#101214" : "#2a2c27") + '"/>' +
            '<ellipse cx="386" cy="272" rx="18" ry="34" fill="' + obj + '" opacity=".5"/>' +
            '<path d="M300 304L300 470" stroke="' + stroke + '" stroke-width="1.2"/>' +
            '<circle cx="300" cy="478" r="6" fill="' + p.accent + '"/>'
        };
      case "drone":
        return {
          shadow: 170,
          clip:
            '<rect x="252" y="252" width="96" height="96" rx="24"/><path d="M270 270L152 196l26-26 118 74Z"/>' +
            '<path d="M330 270L448 196l-26-26-118 74Z"/><path d="M270 330L152 404l26 26 118-74Z"/>' +
            '<path d="M330 330L448 404l-26 26-118-74Z"/>' +
            '<circle cx="160" cy="188" r="60"/><circle cx="440" cy="188" r="60"/><circle cx="160" cy="412" r="60"/><circle cx="440" cy="412" r="60"/>',
          body:
            '<g stroke="' + obj + '" stroke-width="26" stroke-linecap="round">' +
            '<path d="M272 272L160 196M328 272L440 196M272 328L160 404M328 328L440 404"/></g>' +
            '<rect x="248" y="248" width="104" height="104" rx="26" fill="' + obj + '"/>' +
            '<rect x="266" y="266" width="68" height="68" rx="16" fill="' + (p.dark ? "#101214" : "#2b2d28") + '"/>' +
            '<circle cx="300" cy="300" r="12" fill="' + p.accent + '"/>' +
            '<g fill="none" stroke="' + obj + '" stroke-width="5" opacity=".85">' +
            '<ellipse cx="160" cy="188" rx="66" ry="16"/><ellipse cx="440" cy="188" rx="66" ry="16"/>' +
            '<ellipse cx="160" cy="412" rx="66" ry="16"/><ellipse cx="440" cy="412" rx="66" ry="16"/></g>' +
            '<g fill="' + p.accent + '"><circle cx="160" cy="188" r="9"/><circle cx="440" cy="188" r="9"/><circle cx="160" cy="412" r="9"/><circle cx="440" cy="412" r="9"/></g>' +
            '<circle cx="160" cy="188" r="22" fill="' + obj + '"/><circle cx="440" cy="188" r="22" fill="' + obj + '"/>' +
            '<circle cx="160" cy="412" r="22" fill="' + obj + '"/><circle cx="440" cy="412" r="22" fill="' + obj + '"/>' +
            '<path d="M270 236h60" stroke="' + edge + '" stroke-width="2"/>'
        };
      case "hook":
        return {
          shadow: 150,
          clip:
            '<rect x="168" y="176" width="264" height="262" rx="20"/>' +
            '<path d="M222 262c0 46 0 58 18 64m118-64c0 46 0 58 18 64m-176 0h120" fill="none" stroke-width="14"/>',
          body:
            '<rect x="168" y="176" width="264" height="262" rx="20" fill="' + obj + '" opacity=".9"/>' +
            '<rect x="184" y="192" width="232" height="230" rx="12" fill="none" stroke="' + stroke + '" stroke-width="1.4"/>' +
            '<g fill="' + obj + '" stroke="' + edge + '" stroke-width="1">' +
            '<rect x="210" y="262" width="26" height="26" rx="8"/><rect x="284" y="262" width="26" height="26" rx="8"/><rect x="358" y="262" width="26" height="26" rx="8"/>' +
            "</g>" +
            '<g fill="none" stroke="' + acc + '" stroke-width="9" stroke-linecap="round">' +
            '<path d="M223 286c0 34 2 42 18 44M297 286c0 34 2 42 18 44M371 286c0 34 2 42 18 44"/></g>' +
            '<g fill="none" stroke="' + stroke + '" stroke-width="1.2" opacity=".5">' +
            '<path d="M196 226h208M196 376h208M196 402h208"/></g>' +
            '<circle cx="300" cy="206" r="5" fill="' + p.accent + '"/>'
        };
      case "chess":
        return {
          shadow: 118,
          clip:
            '<path d="M226 462h148l-14-40H240Z"/><path d="M248 422h104l-16-160H264Z"/>' +
            '<path d="M264 262h72v-40h-16v-24h-40v24h-16Z"/>' +
            '<path d="M282 198h36v-26h-36Z"/>',
          body:
            '<path d="M218 472h164l-20-44H238Z" fill="' + obj + '"/>' +
            '<path d="M240 428h120l-18-168H258Z" fill="' + obj + '"/>' +
            '<path d="M258 260h84V216h-18v-26h-48v26h-18Z" fill="' + obj + '"/>' +
            '<path d="M280 190h40v-26h-40Z" fill="' + obj + '"/>' +
            '<path d="M240 428h120l-18-168H258Z" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
            '<path d="M258 356h84M264 300h72" stroke="' + stroke + '" stroke-width="1.4"/>' +
            '<path d="M300 260V428" stroke="' + stroke + '" stroke-width="1.2" opacity=".6"/>' +
            '<path d="M258 216h18v-26h48v26h18" fill="none" stroke="' + edge + '" stroke-width="1.4"/>' +
            '<path d="M238 452h124" stroke="' + acc + '" stroke-width="2" opacity=".6"/>' +
            '<circle cx="300" cy="146" r="7" fill="' + p.accent + '"/>'
        };
      default:
        return shape("vase", id, p, o);
    }
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  V.art = { product: art, palettes };
})();
