import './style.css'; 
import loadHome from './home.js';
import loadMenu from './menu.js';
import loadAbout from './about.js';

function init() {
    
    const content = document.getElementById('content');
    const homeBtn = document.getElementById('home-btn');
    const menuBtn = document.getElementById('menu-btn');
    const aboutBtn = document.getElementById('about-btn');
    
    
    const clearContent = () => {
        content.innerHTML = '';
    };

    
    const setActiveButton = (button) => {
        
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        button.classList.add('active');
    };

    
    homeBtn.addEventListener('click', () => {
        clearContent();
        loadHome();
        setActiveButton(homeBtn);
    });

    menuBtn.addEventListener('click', () => {
        clearContent();
        loadMenu();
        setActiveButton(menuBtn);
    });

    aboutBtn.addEventListener('click', () => {
        clearContent();
        loadAbout();
        setActiveButton(aboutBtn);
    });

    
    loadHome();
    setActiveButton(homeBtn);
}


init();