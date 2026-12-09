(function(){
  var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  var RATE=250,EMAIL='reservewoodshotel@demolink.org';
  // mobile nav
  var nav=$('nav'),b=$('.burger');
  if(b)b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  // hero slideshow (pauses when tab hidden)
  var slides=$$('.slide');
  if(slides.length>1){var i=0;setInterval(function(){if(document.hidden)return;slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on')},5500)}
  // scroll reveal
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.reveal').forEach(function(el){io.observe(el)})}
  else $$('.reveal').forEach(function(el){el.classList.add('in')});
  // booking
  var f=$('#bookForm');
  if(f){
    var iso=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    var t=new Date(),n=new Date(Date.now()+864e5),ci=f.checkin,co=f.checkout;
    ci.min=iso(t);co.min=iso(n);ci.value=iso(t);co.value=iso(n);
    ci.addEventListener('change',function(){var d=new Date(ci.value);d.setDate(d.getDate()+1);co.min=iso(d);if(co.value<=ci.value)co.value=iso(d)});
    f.addEventListener('submit',function(e){
      e.preventDefault();var r=$('#book-result'),nights=Math.round((new Date(co.value)-new Date(ci.value))/864e5);
      r.hidden=false;r.className='';
      if(!(nights>0)){r.className='err';r.textContent='Check-out must be after check-in.';return}
      if(+f.adults.value<1){r.className='err';r.textContent='Please select at least 1 adult.';return}
      var s='Stay: '+ci.value+' to '+co.value+' ('+nights+' night'+(nights>1?'s':'')+'), '+f.adults.value+' adult(s), '+f.children.value+' child(ren)';
      var link='mailto:'+EMAIL+'?subject='+encodeURIComponent('Booking request')+'&body='+encodeURIComponent(s);
      r.innerHTML='';r.append(s+'. Estimated from $'+(nights*RATE).toLocaleString()+' at $'+RATE+'/night. ');
      var a=document.createElement('a');a.href=link;a.textContent='Email this request to reservations →';a.style.fontWeight='600';r.append(a);
    });
  }
  // contact + newsletter (no backend: opens the visitor's mail app)
  var c=$('#contactForm');
  if(c)c.addEventListener('submit',function(e){e.preventDefault();
    location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Enquiry from '+c.name.value)+'&body='+encodeURIComponent(c.message.value+'\n\n'+c.name.value+' <'+c.email.value+'>')});
  var nl=$('#newsletter');
  if(nl)nl.addEventListener('submit',function(e){e.preventDefault();nl.innerHTML='<p class="serif" style="font-size:1.4rem;color:var(--maroon)">Thank you for subscribing!</p>'});
})();
