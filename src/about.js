import chefImage from './assets/images/chef.jpg'

function loadAbout() {
    const content = document.getElementById('content');

    const aboutDiv = document.createElement('div');
    aboutDiv.classList.add('about-content');

    const textDiv = document.createElement('div');
    textDiv.classList.add('about-text');

    const headline = document.createElement('h2');
    headline.textContent = 'Our Story';

    const p1 = document.createElement('p');
    p1.textContent = 'The Golden Fork was born from a simple idea: that fine dining could be both elegant and comforting. Our founder, Chef Antoine, travelled the world to gather flavors, bringing them all back to our small kitchen in 2005.';

    const p2 = document.createElement('p');
    p2.style.marginTop = '1rem';
    p2.textContent = 'Today, we are proud to be a cornerstone of the community, offering a unique menu that blends classic techniques with modern innovation. We believe in fresh, local ingredients and the power of a good meal to bring people together.';

    textDiv.appendChild(headline);
    textDiv.appendChild(p1);
    textDiv.appendChild(p2);

    const image = document.createElement('img');
    image.src = chefImage;
    image.alt = 'Our Chef';

    aboutDiv.appendChild(textDiv);
    aboutDiv.appendChild(image);

    content.appendChild(aboutDiv);
}

export default loadAbout;