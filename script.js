// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Form submission
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const name = data.get('name');

  // Replace form with success message
  form.innerHTML = `
    <div style="text-align:center; padding: 40px 0;">
      <div style="font-size: 3rem; margin-bottom: 16px;">&#127881;</div>
      <h3 style="color: #fff; font-size: 1.4rem; margin-bottom: 8px;">Welcome aboard, ${name}!</h3>
      <p style="color: #9ca3af;">We'll be in touch within 24 hours to get you started on your entrepreneurship journey.</p>
    </div>
  `;
});

// Animate elements on scroll
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply scroll animation to cards and steps
document.querySelectorAll('.about-card, .why-card, .service-card, .testimonial-card, .step, .partner-stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
