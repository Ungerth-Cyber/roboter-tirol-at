document.addEventListener('DOMContentLoaded',function(){
  var cat='all', use='all';
  var cards=[].slice.call(document.querySelectorAll('.pcard'));
  var empty=document.getElementById('empty-filter');
  var count=document.getElementById('shown-count');
  function apply(){
    var n=0;
    cards.forEach(function(c){
      var okCat=cat==='all'||c.getAttribute('data-cat')===cat;
      var uses=(c.getAttribute('data-uses')||'').split(/\s+/);
      var okUse=use==='all'||uses.indexOf(use)!==-1;
      var show=okCat&&okUse;
      c.classList.toggle('is-hidden',!show);
      if(show) n++;
    });
    if(empty) empty.classList.toggle('show',n===0);
    if(count) count.textContent=n;
    document.querySelectorAll('[data-filter-cat]').forEach(function(b){
      b.classList.toggle('is-on',b.getAttribute('data-filter-cat')===cat);
    });
    document.querySelectorAll('[data-filter-use]').forEach(function(b){
      b.classList.toggle('is-on',b.getAttribute('data-filter-use')===use);
    });
  }
  document.querySelectorAll('[data-filter-cat]').forEach(function(b){
    b.addEventListener('click',function(){cat=b.getAttribute('data-filter-cat');apply();});
  });
  document.querySelectorAll('[data-filter-use]').forEach(function(b){
    b.addEventListener('click',function(){use=b.getAttribute('data-filter-use');apply();});
  });
});
