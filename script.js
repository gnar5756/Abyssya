document.addEventListener('DOMContentLoaded', () => {
    

    const links = document.querySelectorAll('.nav-link');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccess');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (contactForm.checkValidity()) {
            contactForm.classList.remove('was-validated');
            successAlert.classList.remove('d-none');
            contactForm.reset();
            

            setTimeout(() => {
                successAlert.classList.add('d-none');
            }, 5000);
        } else {

            contactForm.classList.add('was-validated');
        }
    });
});