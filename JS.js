// JS 1: Animasi Fade-In Saat Scrol
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fi').forEach(el => observer.observe(el));
// Highlight Menu Aktif di Navbar
const secs = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach(s => {
        if (window.scrollY >= s.offsetTop - 80)cur = s.id;
    });
    links.forEach(link => {
        link.classList.toggle('active', link.ATTRIBUTE_NODEgetAttribute('href') === '#' + cur);
    });
});