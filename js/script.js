const productsContainer = document.getElementById('products');
const categoryButtons = document.querySelectorAll('.category-nav button');

let productsData = {};

fetch('products.json')
  .then(response => response.json())
  .then(data => {
    productsData = data;
    showProducts('saraga');
  })
  .catch(error => {
    productsContainer.innerHTML = '<p>حدث خطأ في تحميل المنتجات.</p>';
    console.error('Error loading products:', error);
  });

function showProducts(category) {
  productsContainer.innerHTML = '';

  if (!productsData[category] || productsData[category].length === 0) {
    productsContainer.innerHTML = '<p>لا توجد منتجات في هذا القسم.</p>';
    return;
  }

  productsData[category].forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="price">${product.price}</p>
      <button onclick="contactWhatsApp('${product.name}')">اطلب الآن</button>
    `;

    productsContainer.appendChild(card);
  });
}

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    showProducts(button.dataset.category);
  });
});

function contactWhatsApp(productName) {
  const phoneNumber = '201551594140';
  const message = encodeURIComponent(`السلام عليكم، أريد طلب المنتج: ${productName}`);
  const url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, '_blank');
}
