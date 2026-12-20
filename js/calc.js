/* Personal-Ausfall-Rechner – rechnet ausschließlich lokal mit den Eingaben. Es werden keine Daten gesendet. */
(function(){
  var DATA={
    service:{tasks:['Speisen und Getränke an den Tisch bringen','Wege zwischen Küche und Gastraum','Gäste begrüßen und Angebote zeigen','Lieferungen aufs Zimmer'],robots:'BellaBot Pro, KettyBot, FlashBot',anchor:'#service'},
    reinigung:{tasks:['Böden kehren und saugen','Wischen und Scheuersaugen','Flure, Lobby und Hallen','Reinigung außerhalb der Öffnungszeiten'],robots:'CC1, CC1 Pro, Phantas, MT1',anchor:'#reinigung'},
    haus:{tasks:['Material und Waren transportieren','Botengänge über Stockwerke','Lager und Hallen kehren','Lieferwege im Haus, auch per Aufzug','Rasen und gewerbliche Grünflächen mähen'],robots:'T300, FlashBot, MT1, GT3',anchor:'#hauswart'}
  };
  var area='service';
  var nf=new Intl.NumberFormat('de-AT',{maximumFractionDigits:0});
  var nf1=new Intl.NumberFormat('de-AT',{minimumFractionDigits:0,maximumFractionDigits:1});
  function $(id){return document.getElementById(id)}
  function fill(r){var p=(r.value-r.min)/(r.max-r.min)*100;r.style.setProperty('--p',p+'%')}
  function calc(){
    var ma=+$('c-ma').value, tage=+$('c-tage').value, std=+$('c-std').value, satz=+$('c-satz').value, zu=+$('c-zu').value;
    $('v-ma').textContent=ma; $('v-tage').textContent=tage+' Tage'; $('v-std').textContent=std+' h';
    $('v-satz').textContent=nf.format(satz)+' €'; $('v-zu').textContent=zu+' %';
    var ausfallTage=ma*tage, stunden=ausfallTage*std, basis=stunden*satz, mehr=basis*zu/100, gesamt=basis+mehr;
    $('r-std').innerHTML=nf.format(stunden)+'<small>Stunden / Jahr</small>';
    $('r-eq').textContent=ma+' Mitarbeiter × '+tage+' Ausfalltage × '+std+' h';
    $('r-tage').textContent=nf.format(ausfallTage);
    $('r-wochen').textContent=nf1.format(stunden/40);
    $('r-basis').textContent=nf.format(basis)+' €';
    $('r-mehr').textContent=nf.format(mehr)+' €';
    $('r-gesamt').textContent=nf.format(gesamt)+' €';
    var d=DATA[area];
    $('r-tasks').innerHTML=d.tasks.map(function(t){return '<span>'+t+'</span>'}).join('');
    $('r-robots').textContent=d.robots; $('r-link').setAttribute('href',d.anchor);
    document.querySelectorAll('.cin input[type=range]').forEach(fill);
  }
  window.addEventListener('DOMContentLoaded',function(){
    if(!$('c-ma'))return;
    document.querySelectorAll('.cin input[type=range]').forEach(function(r){r.addEventListener('input',calc)});
    document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){
      document.querySelectorAll('.seg button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});
      b.classList.add('on');b.setAttribute('aria-pressed','true');area=b.dataset.a;calc();})});
    calc();
  });
})();
