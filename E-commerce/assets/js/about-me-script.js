// Select all elements you want to animate
const animatedElements = document.querySelectorAll('.autoShow, .fadeUp, .imageReveal');

// One IntersectionObserver for all animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');

    }
  });
}, { threshold: 0.1 });

// Start observing each element
animatedElements.forEach(el => observer.observe(el));

