import restaurantImage from './assets/images/restaurant.jpg'

function loadHome() {
    const content = document.getElementById('content');

    const hero = document.createElement('div');
    hero.classList.add('hero');

    
    
    hero.style.backgroundImage = `url(${restaurantImage})`;

    const headline = document.createElement('h2');
    headline.textContent = 'Taste the Art of Flavor';
    hero.appendChild(headline);

    const copy = document.createElement('p');
    copy.textContent = 'Experience culinary excellence in every bite. Est. 1998';
    hero.appendChild(copy);

    content.appendChild(hero);
}

export default loadHome;