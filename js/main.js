// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add scroll effect to header
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// Simple FAQ accordion (optional enhancement)
document.querySelectorAll('.faq-item h3').forEach(question => {
  question.style.cursor = 'pointer';
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
  });
});

// Track button clicks (placeholder for analytics)
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    console.log('Button clicked:', e.target.textContent);
    // Add your analytics tracking here
  });
});
