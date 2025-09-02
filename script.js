// Simple animation for skills

document.querySelectorAll('.skill').forEach(skill => {

    skill.addEventListener('mouseenter', () => {

        skill.style.transform = 'scale(1.08)';

        skill.style.boxShadow = '0 6px 24px #c59d5f99';

    });

    skill.addEventListener('mouseleave', () => {

        skill.style.transform = 'scale(1)';

        skill.style.boxShadow = 'none';

    });

});

// Smooth scroll for navigation

document.querySelectorAll('nav ul li a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const id = this.getAttribute('href').slice(1);

        document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

    });

});