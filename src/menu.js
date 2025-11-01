import goldenRisottoImage from './assets/images/golden-risotto.jpg'
import laveCakeImage from './assets/images/lava-cake.jpg'
import searedScallopsImage from './assets/images/seared-scallops.jpg'

function loadMenu() {
    const content = document.getElementById('content');

    const menuGrid = document.createElement('div');
    menuGrid.classList.add('menu-grid');

    
    const createMenuItem = (name, price, description, imgSrc) => {
        const item = document.createElement('div');
        item.classList.add('menu-item');

        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = name;

        const itemContent = document.createElement('div');
        itemContent.classList.add('menu-item-content');

        const itemHeader = document.createElement('div');
        itemHeader.classList.add('menu-item-header');

        const title = document.createElement('h3');
        title.textContent = name;

        const priceTag = document.createElement('span');
        priceTag.classList.add('price');
        priceTag.textContent = price;

        itemHeader.appendChild(title);
        itemHeader.appendChild(priceTag);

        const desc = document.createElement('p');
        desc.textContent = description;

        itemContent.appendChild(itemHeader);
        itemContent.appendChild(desc);
        item.appendChild(img);
        item.appendChild(itemContent);

        return item;
    };

    
    menuGrid.appendChild(
        createMenuItem(
            'Golden Risotto', 
            '$22', 
            'Creamy arborio rice with saffron, parmesan, and a touch of gold leaf.',
            goldenRisottoImage
        )
    );

    menuGrid.appendChild(
        createMenuItem(
            'Seared Scallops', 
            '$28', 
            'Pan-seared scallops with a lemon-butter sauce and asparagus.',
            searedScallopsImage
        )
    );

     menuGrid.appendChild(
        createMenuItem(
            'Lava Cake', 
            '$14', 
            'Warm chocolate cake with a molten center, served with vanilla ice cream.',
            laveCakeImage
        )
    );

    content.appendChild(menuGrid);
}

export default loadMenu;