const modal = document.querySelector('.nav-second');
const modalOpen = document.querySelector('.hamburger_open');
const modalClose = document.querySelector('.hamburger_close');

const main = document.querySelector('.main');
const footer = document.querySelector('.footer');

modalOpen.addEventListener('click', function() {
    modal.classList.remove('none');
    main.classList.add('none');
    footer.classList.add('none');
})

modalClose.addEventListener('click', function() {
    modal.classList.add('none');
    main.classList.remove('none');
    footer.classList.remove('none');
})