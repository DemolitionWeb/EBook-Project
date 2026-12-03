const searchForm = document.querySelector('.search-form');
const loginForm = document.querySelector('.login-form-container');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
}

document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.add('active');
}

document.querySelector('#close-login-btn').onclick = () => {
    loginForm.classList.remove('active');
}

document.querySelector('#home-search-btn').onclick = () => {
    searchForm.classList.add('active');
    document.querySelector('#search-box').focus({ preventScroll: true });
}

document.querySelector('#home-sell-btn').onclick = () => {
    loginForm.classList.add('active');
}

window.onscroll = () => {
    searchForm.classList.remove('active');
    if (window.scrollY > 80) {
        document.querySelector('.header .header-2').classList.add('active');
    } else {
        document.querySelector('.header .header-2').classList.remove('active');
    }
}

window.onload = () => {
    if (window.scrollY > 80) {
        document.querySelector('.header .header-2').classList.add('active');
    } else {
        document.querySelector('.header .header-2').classList.remove('active');
    }
}
