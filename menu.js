const menu = document.querySelector('.menu');
const sections = document.querySelector('#sections');
menu.hidden = false;

menu.addEventListener('click', () => {
    const expanded = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!expanded));
});

sections.addEventListener('click', () => menu.setAttribute('aria-expanded', 'false'));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
    }
});
