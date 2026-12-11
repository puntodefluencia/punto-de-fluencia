// Figuritas decorativas por cuenta. Los colores de la app son siempre los de Punto de fluencia;
// cada cuenta puede sumar su propio juego de figuras. Dibujos originales, hechos para esta app.
// Para agregar una cuenta: escribe su nombre (sin tildes, en minúsculas) en CUENTAS con el juego que usa.
(function(){
  var CUENTAS={'invasion animal':'mascotas','hilti':'herramientas'};
  var norm=function(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim()};

  // Figuras base en una caja de 40 × 40. «c» es el color (en el patrón de fondo es un color fijo).
  var F={
    huella:function(c){return'<g fill="'+c+'"><ellipse cx="20" cy="26" rx="8" ry="6.5"/><ellipse cx="10.5" cy="16.5" rx="3.2" ry="4.3" transform="rotate(-22 10.5 16.5)"/><ellipse cx="16.5" cy="10.5" rx="3.2" ry="4.5" transform="rotate(-8 16.5 10.5)"/><ellipse cx="23.5" cy="10.5" rx="3.2" ry="4.5" transform="rotate(8 23.5 10.5)"/><ellipse cx="29.5" cy="16.5" rx="3.2" ry="4.3" transform="rotate(22 29.5 16.5)"/></g>'},
    hueso:function(c){return'<g fill="'+c+'"><rect x="11" y="17" width="18" height="6" rx="2"/><circle cx="11" cy="16" r="4.2"/><circle cx="11" cy="24" r="4.2"/><circle cx="29" cy="16" r="4.2"/><circle cx="29" cy="24" r="4.2"/></g>'},
    espina:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14l6 6-6 6M11 20h16M15.5 14v12M20.5 13v14"/><path d="M26 13c6.5 0 10 3.5 10 7s-3.5 7-10 7z" fill="'+c+'"/></g>'},
    pelota:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.4"><circle cx="20" cy="20" r="10.5"/><path d="M12.4 13c4.6 3.8 4.6 10.2 0 14M27.6 13c-4.6 3.8-4.6 10.2 0 14"/></g>'},
    corazon:function(c){return'<path fill="'+c+'" d="M20 31s-11-6.5-11-14a6 6 0 0 1 11-3.2A6 6 0 0 1 31 17c0 7.5-11 14-11 14z"/>'},
    lana:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round"><circle cx="18" cy="18" r="10"/><path d="M10 13c6 0 12 4 15 11M9.5 19.5c5 0 9.5 3 11.5 8.5M14.5 9c4 2 8 6.5 11 12M26 25c3 4.5 6.5 6 10 3.5"/></g>'},
    tuerca:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linejoin="round"><path d="M20 8 30.4 14v12L20 32 9.6 26V14z"/><circle cx="20" cy="20" r="4.8"/></g>'},
    tornillo:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.3" stroke-linecap="round"><path d="M20 10v23M16 15.5l8 2.5M16 20.5l8 2.5M16 25.5l8 2.5"/><rect x="12" y="6" width="16" height="5" rx="1.5" fill="'+c+'"/></g>'},
    llave:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round"><path d="M10 32 23.5 16.5"/><path d="M22.5 9.5A6.5 6.5 0 1 0 31 18"/></g>'},
    martillo:function(c){return'<g fill="'+c+'"><rect x="18" y="13" width="4.5" height="21" rx="1.8"/><rect x="9" y="6" width="22" height="8.5" rx="2"/></g>'},
    regla:function(c){return'<g fill="none" stroke="'+c+'" stroke-width="2.2"><rect x="5" y="14" width="30" height="11" rx="1.5"/><path d="M10 14v4M15 14v6M20 14v4M25 14v6M30 14v4"/></g>'},
    engranaje:function(c){return'<g fill="none" stroke="'+c+'"><circle cx="20" cy="20" r="10" stroke-width="4.5" stroke-dasharray="3.9 3.95"/><circle cx="20" cy="20" r="7.5" stroke-width="2.4"/><circle cx="20" cy="20" r="2.4" stroke-width="2"/></g>'}
  };
  function pon(fig,c,x,y,s,r){return'<g transform="translate('+x+' '+y+') rotate('+(r||0)+' '+(20*s)+' '+(20*s)+') scale('+s+')">'+F[fig](c)+'</g>'}

  // Patrón de fondo de cada juego, muy suave, como papel de regalo.
  var PATRON={
    mascotas:[['huella',6,6,.8,-16],['hueso',80,4,.8,28],['pelota',44,42,.7,0],['corazon',104,50,.62,12],['espina',4,86,.78,-12],['lana',74,94,.72,0]],
    herramientas:[['tuerca',6,6,.78,0],['llave',80,2,.82,0],['martillo',42,42,.74,-24],['tornillo',104,48,.7,18],['regla',2,88,.8,-14],['engranaje',76,94,.74,0]]
  };
  function patron(juego,c){
    var g=PATRON[juego].map(function(p){return pon(p[0],c,p[1],p[2],p[3],p[4])}).join('');
    return'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140"><g opacity=".075">'+g+'</g></svg>')+'")';
  }

  // Personajes a color: usan las variables --fig-a (naranjo), --fig-b (azul/crema), --fig-c, --fig-d.
  var A='var(--fig-a)',B='var(--fig-b)',C='var(--fig-c)',D='var(--fig-d)';
  function perro(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'
    +'<ellipse cx="-18.5" cy="-1" rx="7.5" ry="14.5" transform="rotate(18 -18.5 -1)" fill="'+B+'"/><ellipse cx="18.5" cy="-1" rx="7.5" ry="14.5" transform="rotate(-18 18.5 -1)" fill="'+B+'"/>'
    +'<circle r="19.5" fill="'+A+'"/><ellipse cx="8" cy="-6" rx="6.5" ry="5.5" fill="'+D+'"/>'
    +'<ellipse cy="9" rx="11" ry="8.5" fill="'+C+'"/><path d="M-2.6 13.2c0 4.6 5.2 4.6 5.2 0z" fill="#E46F5E"/>'
    +'<path d="M0 7v4M-4.8 11c2.2 2.4 7.4 2.4 9.6 0" stroke="'+B+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
    +'<ellipse cy="5" rx="4.3" ry="3.1" fill="'+B+'"/><circle cx="-7.5" cy="-5.5" r="2.7" fill="'+B+'"/><circle cx="7.5" cy="-5.5" r="2.7" fill="'+B+'"/>'
    +'<circle cx="-6.6" cy="-6.4" r=".9" fill="#fff"/><circle cx="8.4" cy="-6.4" r=".9" fill="#fff"/></g>'}
  function gato(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'
    +'<path d="M-17.5-3-15.5-24-3.5-14.5zM17.5-3 15.5-24 3.5-14.5z" fill="'+B+'"/><path d="M-13.6-9.5-13-19.5-6.6-14.2zM13.6-9.5 13-19.5 6.6-14.2z" fill="'+A+'"/>'
    +'<ellipse cy="2" rx="19.5" ry="16.5" fill="'+B+'"/>'
    +'<ellipse cx="-7" cy="0" rx="3.6" ry="4.2" fill="'+A+'"/><ellipse cx="7" cy="0" rx="3.6" ry="4.2" fill="'+A+'"/><ellipse cx="-7" cy="0" rx="1.1" ry="3" fill="'+B+'"/><ellipse cx="7" cy="0" rx="1.1" ry="3" fill="'+B+'"/>'
    +'<path d="M-2.6 6h5.2L0 9z" fill="'+A+'"/><path d="M0 9c-.8 2.6-4 2.8-5 1M0 9c.8 2.6 4 2.8 5 1M-8 7.5h-11M-8 10l-10 3M8 7.5h11M8 10l10 3" stroke="'+C+'" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>'}
  function pelota(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle r="10" fill="'+A+'"/><path d="M-7.2-6.8c4.4 3.6 4.4 10 0 13.6M7.2-6.8c-4.4 3.6-4.4 10 0 13.6" stroke="'+C+'" stroke-width="2" fill="none"/></g>'}
  function hueso(x,y,s,r){return'<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+(s||1)+') translate(-20 -20)">'+F.hueso(D)+'</g>'}
  function lana(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle r="10.5" fill="'+D+'"/><path d="M-8.5-5c6 0 12 4 15 11M-9.5 1c5 0 9.5 3 11.5 8.5M-4-9.5c4 2 8 6.5 11 12M8 6c3 4.5 6.5 6 10 3.5" stroke="'+A+'" stroke-width="2" fill="none" stroke-linecap="round"/></g>'}
  function huella(x,y,s,r){return'<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+(s||1)+') translate(-20 -20)">'+F.huella(A)+'</g>'}

  // Herramientas a color (cuenta Hilti). Dibujos genéricos, sin marcas.
  function g(x,y,s,r,cuerpo){return'<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+(s||1)+')">'+cuerpo+'</g>'}
  function taladro(x,y,s,r){return g(x,y,s,r,
    '<rect x="-24" y="-16" width="36" height="17" rx="7" fill="'+A+'"/><rect x="-27" y="-13" width="7" height="11" rx="2.5" fill="'+B+'"/>'
    +'<path d="M-14-12.5v10M-10-12.5v10" stroke="'+C+'" stroke-width="1.6" stroke-linecap="round"/>'
    +'<rect x="12" y="-12" width="7" height="9" rx="1.5" fill="'+B+'"/><rect x="19" y="-9" width="13" height="3" rx="1.2" fill="'+B+'"/>'
    +'<path d="M-9 0h11l3 18h-11z" fill="'+B+'"/><rect x="2.6" y="3" width="3.4" height="5.5" rx="1.3" fill="'+A+'"/>'
    +'<rect x="-15" y="17" width="25" height="9" rx="2.5" fill="'+A+'"/><rect x="-15" y="17" width="25" height="3" rx="1.5" fill="'+D+'"/>')}
  function casco(x,y,s,r){return g(x,y,s,r,
    '<path d="M-19 3a19 19 0 0 1 38 0z" fill="'+A+'"/><rect x="-4" y="-16.5" width="8" height="19" rx="3.5" fill="'+D+'"/>'
    +'<rect x="-26" y="2" width="52" height="7" rx="3.5" fill="'+A+'"/><path d="M-19 2.5h38" stroke="'+B+'" stroke-width="1.6"/>')}
  function martillo(x,y,s,r){return g(x,y,s,r,
    '<rect x="-3" y="-9" width="6" height="35" rx="2.5" fill="'+D+'"/><rect x="-3.4" y="13" width="6.8" height="13" rx="2.6" fill="'+A+'"/>'
    +'<rect x="-15" y="-17" width="26" height="10" rx="2" fill="'+B+'"/><path d="M11-15c5 0 8 3 9 7.5" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round"/>')}
  function llave(x,y,s,r){return g(x,y,s,r,
    '<path d="M0-12V22" stroke="'+B+'" stroke-width="7" stroke-linecap="round"/><circle cy="-19" r="11" fill="'+B+'"/>'
    +'<path d="M-4-33h8v9.5a4 4 0 0 1-8 0z" fill="var(--bg)"/><circle cy="15" r="2.3" fill="var(--bg)"/>')}
  function destornillador(x,y,s,r){return g(x,y,s,r,
    '<rect x="-5.5" y="-26" width="11" height="22" rx="4.5" fill="'+A+'"/><path d="M-2-22v14M2-22v14" stroke="'+C+'" stroke-width="1.3" stroke-linecap="round"/>'
    +'<rect x="-1.8" y="-5" width="3.6" height="24" rx="1" fill="'+B+'"/><path d="M-1.8 19h3.6l-1.8 5z" fill="'+B+'"/>')}
  function huincha(x,y,s,r){return g(x,y,s,r,
    '<rect x="14" y="7" width="22" height="6" fill="'+D+'"/><path d="M19 7v3M24 7v2M29 7v3M34 7v2" stroke="'+B+'" stroke-width="1.2"/><rect x="35" y="5" width="3" height="10" rx="1" fill="'+B+'"/>'
    +'<rect x="-16" y="-16" width="32" height="32" rx="9" fill="'+A+'"/><circle r="7" fill="'+B+'"/><circle r="2.5" fill="'+A+'"/>')}
  function tuerca(x,y,s,r){return g(x,y,s,r,
    '<path d="M0-10 8.66-5v10L0 10-8.66 5v-10z" fill="'+D+'"/><circle r="4" fill="'+C+'" stroke="'+B+'" stroke-width="1.6"/>')}
  function caja(x,y,s,r){return g(x,y,s,r,
    '<path d="M-10-14v-5h20v5" fill="none" stroke="'+B+'" stroke-width="3.5" stroke-linejoin="round"/><rect x="-24" y="-14" width="48" height="11" rx="3" fill="'+B+'"/>'
    +'<rect x="-24" y="-4" width="48" height="22" rx="3" fill="'+A+'"/><rect x="-4" y="-6" width="8" height="6.5" rx="1.5" fill="'+D+'"/>')}

  // Escenas junto al título. Cada juego tiene cuatro (una por tipo de pantalla).
  var ESCENAS={
    mascotas:{
      uno:function(){return perro(36,48)+gato(86,50)+pelota(61,78,.75)},
      dos:function(){return hueso(28,74,.8,-18)+perro(62,44,1.05)+huella(100,72,.45,18)},
      tres:function(){return lana(26,70,.95)+gato(70,46,1.05)+huella(106,22,.42,24)},
      cuatro:function(){return pelota(26,56,1.1)+hueso(70,34,.95,22)+lana(94,68,.9)+huella(56,78,.5,-14)}
    },
    herramientas:{
      uno:function(){return tuerca(16,74,.6,10)+taladro(50,38,1.1)+casco(94,68,.72)},
      dos:function(){return huincha(34,44,.95)+destornillador(100,46,.85,22)+tuerca(52,78,.5)},
      tres:function(){return martillo(22,46,.8,-28)+casco(66,56,1.05)+tuerca(106,28,.55,15)},
      cuatro:function(){return destornillador(18,46,.72,-24)+caja(60,56,1.0)+llave(102,44,.68,32)}
    }
  };
  var activo='';
  function escena(nombre){var E=ESCENAS[activo]||ESCENAS.mascotas;return'<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false">'+(E[nombre]||E.uno)()+'</svg>'}
  // Algo que se asoma sobre la barra de abajo: un gato (mascotas) o un casco (herramientas).
  function asoma(){if(activo==='herramientas')return'<svg viewBox="0 0 70 40" aria-hidden="true" focusable="false">'+casco(35,29.5,1.18)+'</svg>';return'<svg viewBox="0 0 70 40" aria-hidden="true" focusable="false"><g transform="translate(35 31)">'
    +'<path d="M-17.5-3-15.5-24-3.5-14.5zM17.5-3 15.5-24 3.5-14.5z" fill="'+B+'"/><path d="M-13.6-9.5-13-19.5-6.6-14.2zM13.6-9.5 13-19.5 6.6-14.2z" fill="'+A+'"/>'
    +'<ellipse cy="6" rx="19.5" ry="16.5" fill="'+B+'"/><ellipse cx="-7" cy="-1" rx="3.4" ry="3.9" fill="'+A+'"/><ellipse cx="7" cy="-1" rx="3.4" ry="3.9" fill="'+A+'"/><ellipse cx="-7" cy="-1" rx="1" ry="2.8" fill="'+B+'"/><ellipse cx="7" cy="-1" rx="1" ry="2.8" fill="'+B+'"/>'
    +'<path d="M-2.4 3.5h4.8L0 6.2z" fill="'+A+'"/>'
    +'<ellipse cx="-17" cy="6.5" rx="6.5" ry="4" fill="'+B+'" stroke="'+C+'" stroke-width="1.2"/><ellipse cx="17" cy="6.5" rx="6.5" ry="4" fill="'+B+'" stroke="'+C+'" stroke-width="1.2"/>'
    +'<path d="M-19 4.5v3.5M-15 4.5v3.5M15 4.5v3.5M19 4.5v3.5" stroke="'+C+'" stroke-width="1.1" stroke-linecap="round"/></g></svg>'}

  var hechos={};
  function estilos(j){if(hechos[j])return;hechos[j]=1;var css=document.createElement('style'),q=':root[data-figuras="'+j+'"]';
    css.textContent=q+' body{background-image:'+patron(j,'#0C1D31')+'}'
      +'@media (prefers-color-scheme:dark){'+q+':not([data-theme="light"]) body{background-image:'+patron(j,'#F4F1EA')+'}}'
      +q+'[data-theme="dark"] body{background-image:'+patron(j,'#F4F1EA')+'}';
    document.head.appendChild(css)}

  window.PF_FIGURAS={
    // Juego de figuras de una cuenta ('' si no tiene).
    de:function(cuenta){return CUENTAS[norm(cuenta)]||''},
    // Activa (o quita) las figuras en la página según la cuenta.
    aplicar:function(cuenta){var j=this.de(cuenta),r=document.documentElement;
      activo=j;if(j){estilos(j);if(r.getAttribute('data-figuras')!==j)r.setAttribute('data-figuras',j)}else if(r.hasAttribute('data-figuras'))r.removeAttribute('data-figuras');return j},
    escena:escena,asoma:asoma
  };
})();
