// hamburger toggle
const hamb = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
if (hamb) {
  hamb.addEventListener('click', ()=> menu.classList.toggle('open'));
}

// smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth'});
    // close menu on small screens
    if(menu.classList.contains('open')) menu.classList.remove('open');
  });
});