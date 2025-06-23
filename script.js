// document.addEventListener('DOMContentLoaded', () => {
const navLinkElmnts = document.querySelectorAll('.nav-link');
const sectionElmnts = document.querySelectorAll('.section');
const resumeBtn = document.getElementById('my-resume');
const hamburgerIcon = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-items');

// Ensure menu is closed by default on load
navLinks.classList.add('active');
hamburgerIcon.classList.remove('active');
// hamburgerIcon.classList.toggle('active');

// Scroll active section logic
let currentSection = 'home';

window.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0); // Scrolls to the top-left of the page (home section)
});

window.addEventListener('scroll', () => {
    sectionElmnts.forEach(eachSection => {
        if (window.scrollY >= (eachSection.offsetTop - 200)) {
            currentSection = eachSection.id;
        }
    });

    // navLinkElmnts.forEach(eachNavLink => {
    //     if (eachNavLink.href.includes(currentSection)) {
    //         document.querySelector('.active').classList.remove('active');
    //         eachNavLink.classList.add('active')
    //     }
    // })

    // navLinkElmnts.forEach(eachNavLink => {
    //     if (eachNavLink.href.includes(currentSection)) {
    //         // document.navLinkElmnts.querySelector('.active')?.classList.add('active');
    //         document.querySelector('.active')?.classList.add('active');
    //         eachNavLink.classList.add('active');
    //     }
    // });

    navLinkElmnts.forEach(eachNavLink => {
        eachNavLink.classList.remove('active'); // Remove from all first
    });

    navLinkElmnts.forEach(eachNavLink => {
        if (eachNavLink.href.includes(currentSection)) {
            eachNavLink.classList.add('active'); // Add only to current
        }
    });
});

// Resume download
resumeBtn.addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = 'mytempresume.pdf'; // Change this if needed
    link.download = "Krish's Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Hamburger toggle
hamburgerIcon.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    hamburgerIcon.classList.toggle('active');
});

// Close menu on nav item click (mobile)
navItems.forEach(item => {
    item.addEventListener('click', function () {
        navLinks.classList.add('active');
        hamburgerIcon.classList.toggle('active');
    });
});
// });
