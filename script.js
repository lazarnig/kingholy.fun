const tourDates = [
    { date: 'Oct 12', venue: 'The Forum', city: 'London', link: '#' },
    { date: 'Oct 15', venue: 'Le Zenith', city: 'Paris', link: '#' },
    { date: 'Oct 20', venue: 'MSG', city: 'New York', link: '#' },
];

const tourContainer = document.getElementById('tour-list');

tourDates.forEach(event => {
    const html = `
        <div class="tour-item">
            <span>${event.date}</span>
            <span><strong>${event.venue}</strong></span>
            <span>${event.city}</span>
            <a href="${event.link}" class="btn" style="padding: 0.5rem 1rem;">Tickets</a>
        </div>
    `;
    tourContainer.innerHTML += html;
});

// Smooth Scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    
    // For now, just show an alert. Later you can connect this to a service like Formspree.
    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
});

// Newsletter handling
const newsForm = document.getElementById('newsletter-form');
if(newsForm) {
    newsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('news-email').value;
        alert(`Awesome! We'll notify ${email} as soon as the track drops.`);
        newsForm.reset();
    });
}