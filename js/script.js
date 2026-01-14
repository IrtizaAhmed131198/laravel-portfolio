$(document).ready(function(){
    // Scroll to Top
    $('#scrollTop').click(function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Scroll to Bottom
    $('#scrollBottom').click(function() {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    });

    $('.project-slider').slick({
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,          // enable auto slide
        autoplaySpeed: 2000,     // time in ms (2 seconds)
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
});

document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('statusMsg');
    const btn = e.target.querySelector('button');
    
    btn.disabled = true;
    status.classList.remove('d-none', 'text-danger', 'text-success');
    status.innerText = 'Sending...';

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    try {
        const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            status.innerText = 'Success: Message received.';
            status.classList.add('text-success');
            e.target.reset();
        } else {
            throw new Error('Failed');
        }
    } catch (err) {
        status.innerText = 'Error: Failed to send packet.';
        status.classList.add('text-danger');
    } finally {
        btn.disabled = false;
    }
});