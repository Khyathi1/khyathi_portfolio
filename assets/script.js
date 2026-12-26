const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector("#nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));document.querySelector("#year").textContent=new Date().getFullYear();

// Reveal content as it enters the viewport. Reduced-motion users see all content immediately.
const revealTargets = document.querySelectorAll('.section-kicker, .section h2, .about-copy, .project-card, .research-visual, .contribution-card, .timeline-item, .toolkit, .contact-section h2');
revealTargets.forEach((el) => el.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}
