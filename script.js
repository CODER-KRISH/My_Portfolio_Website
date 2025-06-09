
let navLinkElmnts = document.querySelectorAll('.nav_link');
let sectionElmnts = document.querySelectorAll('.section');

let currentSection = 'home';
window.addEventListener('scroll', () => {
    sectionElmnts.forEach(eachSection => {
        if (window.scrollY >= (eachSection.offsetTop - 200)) {
            currentSection = eachSection.id;
        }
    });

    navLinkElmnts.forEach(eachNavLink => {
        if (eachNavLink.href.includes(currentSection)) {
            document.querySelector('.active').classList.remove('active');
            eachNavLink.classList.add('active')
        }
    })
});