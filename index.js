const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach (link => {
        link.classList.remove('.active');
      });

      const id = entry.target.getAttribute('id');

      const activeLink = document.querySelector(`.nav-link[href = "#${id}"]`);

      activeLink.classList.add('.active');
    }
  });
}, {threshold: 0.6});

sections.forEach(section => {
  observer.observe(section);
});

const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
  link.addEventListener('click', () => {
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  })
})
