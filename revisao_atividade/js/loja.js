const products = [
    {
      id: 'p1',
      name: 'Dodge Charger SRT Hellcat 2023',
      price: 850000.00,
      image: 'https://hpe-photos.s3.us-east-2.amazonaws.com/wp-content/uploads/2023/08/Hennessey-2023-black-charger-widebody-for-sale-2.jpg',
      description: 'O puro suco do muscle car americano. V8 Supercharged alcançando 326km/h.',
      specs: {
          motor: 'V8 HEMI 6.2L Supercharged',
          potência: '717 cv',
          câmbio: 'Automático 8 marchas',
          tração: 'Traseira',
          cor: 'Black',
          ano: 2023
      }
    },
     {
      id: 'p8',
      name: 'Dodge Charger SRT8 2014',
      price:  490000.00,
      image: 'https://www.amcarguide.com/wp-content/gallery/srt8-charger/srt-8-2012-dodge-charger-srt8-01.jpg',
      description: 'O Dodge Charger SRT8 2014 é um muscle car sedã de alto desempenho, notável por seu motor V8 HEMI de 6.4 litros que produz 470 cavalos de potência.',
      specs: {
          motor: '6.4L V8 HEMI aspirado.',
          potência: '470 cv',
          câmbio: 'Automática de 5 velocidades',
          tração: 'Traseira',
          cor: 'Silver',
          ano: 2014
      }
    },
    {
      id: 'p4',
      name: 'Dodge Challenger SRT Demon 170 2023',
      price: 2000000.00,
      image: 'https://img.auto-motor-und-sport.de/_/bg:FFFFFF/f:best/rt:fill/w:2200/plain/2073991.jpg',
      description: 'Performance de pista. Motor V8 de 6.2L Supercharged.',
      specs: {
          motor: '6.2L V8 Supercharged',
          potência: '1.040 cv',
          câmbio: 'Automática de 8 marchas',
          tração: 'Traseira',
          cor: 'Purple',
          ano: 2023
      }
    },
     {
      id: 'p9',
      name: 'Dodge Viper 2017',
      price:  3000000.00,
      image: 'https://www.thelastdetail.com/galleria_images/1084/1084_main_l.jpg',
      description: 'O Dodge Viper 2017 possui um motor V10 de 8.4 litros aspirado, que entrega cerca de 654 cavalos de potência.',
      specs: {
          motor: 'V10 de 8,4 litros.',
          potência: '645 cv',
          câmbio: 'Manual de 6 velocidades',
          tração: 'Traseira',
          cor: 'Silver',
          ano: 2017
      }
    },
    {
      id: 'p3',
      name: ' Hennessey Camaro ZL1 Exorcist Final Edition 2023',
      price: 545000.00,
      image: 'https://www.motoringresearch.com/wp-content/uploads/2021/07/001-Hennessey-Exorcist-Anniversary.jpg',
      description: 'Performance de pista. Motor V8 de 6.2L LT4 Supercharged.',
      specs: {
          motor: 'V8 6.2 LT4 Supercharged',
          potência: '1.013 cv',
          câmbio: 'Manual de 6 marchas ou automático de 10 marchas',
          tração: 'Traseira',
          cor: 'Red and Black',
          ano: 2023
      }
    },
    {
      id: 'p5',
      name: ' Corvette Stingray 2020',
      price:  1100000.00,
      image: 'https://media.carsandbids.com/cdn-cgi/image/width=2080,quality=70/4822e9034b0b6b357b3f73fabdfc10e586c36f68/photos/application/s-ffm0rj07aEO/edit/v12EA.jpg?t=173168266491',
      description: 'V8 6.2L LT2 aspirado com 495 cv.',
      specs: {
          motor: 'V8 6.2L LT2 aspirado',
          potência: '495 cv',
          câmbio: 'Automática de dupla embreagem de 8 velocidades',
          tração: 'Traseira',
          cor: 'Orange',
          ano: 2020
      }
    },
    {
      id: 'p6',
      name: 'Chevrolet Camaro Z28 2015',
      price:  260000.00,
      image: 'https://bringatrailer.com/wp-content/uploads/2021/06/2015_chevrolet_camaro_1627410060b55553202001_exterior_Chevrolet_Camaro_20210701_002-scaled.jpg?fit=940%2C627',
      description: 'Muscle car equipado com um motor V8 7.0L (LS7) de 500 cv.',
      specs: {
          motor: 'V8 7.0L (LS7)',
          potência: '505 cv',
          câmbio: 'Manual de 6 velocidades',
          tração: 'Traseira',
          cor: 'White',
          ano: 2015
      }
    },
    {
      id: 'p7',
      name: 'Ford Mustang Dark Horse 2025',
      price:  649000.00,
      image: 'https://cdn.autopapo.com.br/box/uploads/2024/06/10082347/ford-mustang-gt-performance-2025-azul-frente-lateral-traseira-detalhes-9.jpg',
      description: 'O Ford Mustang Dark Horse 2025 é a versão de linha mais potente do Mustang já oferecida no Brasil.',
      specs: {
          motor: '5.0 V8 Coyote aspirado de 4ª geração.',
          potência: '507 cv',
          câmbio: 'Automática de 10 marchas',
          tração: 'Traseira',
          cor: 'Light blue',
          ano: 2025
      }
    },
    {
      id: 'p2',
      name: 'Ford Mustang Shelby GT500 2013',
      price: 599000.00,
      image: 'https://images.squarespace-cdn.com/content/v1/5a625406a9db094b68b99a98/39911314-9b8a-4a13-be90-89e7f1325bd7/2013-ford-mustang-shelby-gt500-movie-car-need-for-speed-movie.jpg',
      description: 'Equipado com um motor V8 5.8 litros superalimentado.',
      specs: {
          motor: 'V8 de 5.8L superalimentado',
          potência: '662 cv',
          câmbio: 'Manual de 6 velocidades',
          tração: 'Traseira',
          cor: 'Silver and blue',
          ano: 2013
      }
    }
];


// Selecionar Elementos do DOM 

const cardsContainer = document.getElementById('cards');
const detailsWrapper = document.getElementById('product-details-wrapper');
const detailsContent = document.getElementById('product-details-content');
const closeBtn = document.getElementById('close-btn');
 
function formatPrice(price) {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function createProductCard(produto) {
    const col = document.createElement('div');
    col.className = 'col'; 

    const card = document.createElement('div');
    card.className = 'card shadow-sm h-100 product-card'; 

    const img = document.createElement('img');
    img.className = 'card-img-top';
    img.src = produto.image;
    img.alt = produto.name;

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const title = document.createElement('h5');
    title.className = 'card-title';
    title.textContent = produto.name;

    const price = document.createElement('p');
    price.className = 'card-text fw-bold text-danger';
    price.textContent = `A partir de ${formatPrice(produto.price)}`;

    cardBody.appendChild(title);
    cardBody.appendChild(price);
    card.appendChild(img);
    card.appendChild(cardBody);
    col.appendChild(card);

    // Adiciona o evento,

    card.addEventListener('click', () => {
        showProductDetails(produto.id);
    });

    return col;
}


function renderProducts(lista) {
    cardsContainer.innerHTML = '';
    lista.forEach(produto => {
        const cardElement = createProductCard(produto);
        cardsContainer.appendChild(cardElement);
    });
}

function showProductDetails(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) {
        detailsContent.innerHTML = '<p class="text-danger">Produto não encontrado.</p>';
        return;
    }

    let specsHtml = '';
    for (const key in product.specs) {
 
        const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
        specsHtml += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span class="fw-semibold">${formattedKey}:</span>
                <span>${product.specs[key]}</span>
            </li>
        `;
    }

    const html = `
        <div class="row g-4 p-3 p-md-5">
            <div class="col-md-6">
                <img src="${product.image}" alt="${product.name}" class="img-fluid rounded shadow">
            </div>
            <div class="col-md-6">
                <h2 class="h3 fw-bold">${product.name}</h2>
                <h3 class="text-primary fw-bolder">${formatPrice(product.price)}</h3>
                <p class="lead">${product.description}</p>
                
                <h4 class="h5 mt-4 mb-2">Especificações Técnicas:</h4>
                <ul class="list-group list-group-flush">
                    ${specsHtml}
                </ul>
                
                <button class="btn btn-success btn-lg mt-4 w-100">Solicitar Cotação</button>
            </div>
        </div>
    `;

    detailsContent.innerHTML = html;
    detailsWrapper.classList.remove('d-none');
    detailsWrapper.scrollIntoView({ behavior: 'smooth' });
}

function closeDetails() {
    detailsWrapper.classList.add('d-none');
    const productSection = document.getElementById('produtos');
    productSection.scrollIntoView({ behavior: 'smooth' });
}

// Event Listeners
closeBtn.addEventListener('click', closeDetails);

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});