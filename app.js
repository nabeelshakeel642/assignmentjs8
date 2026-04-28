async function getData() {
    let loading = document.getElementById("loading")
    loading.innerText = 'loading start....'
    try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        const { products } = await response.json()
        renderCards(products)
    } catch (error) {
        let errorElement = document.getElementById("error")
        errorElement.innerText = 'Data not found'
    } finally{
        loading.innerText = 'loading end....'
    }
}

function renderCards(products) {
    const productsElement = document.getElementById("products")

    products.map((product) => {
        const { id, title, description, price, discountPercentage, thumbnail } = product

        productsElement.innerHTML += `<div class="card">
  <img class="card-img" src=${thumbnail} />

  <div class="card-body">
    <h2 class="title">${title}</h2>

    <p class="description">
    ${description}
    </p>

    <div class="price-section">
      <span>$${price}</span>
      <span class="discount">${discountPercentage}% OFF</span>
    </div>

    <div class="rating">⭐</div>

    <button class="btn" onclick="showSingleProduct(${id})">View Detail</button>
  </div>
</div>`
    })
}


function showSingleProduct(id) {
    window.location.href = `detail.html?id=${id}`;
}

const params = new URLSearchParams(window.location.search);
const id = params.get("id");


fetch(`https://dummyjson.com/products/${id}`)
  .then(res => res.json())
  .then(product => {
    let container = document.getElementById("product-detail");

    container.innerHTML = `
      <div>
        <img src="${product.thumbnail}" width="300">
        <h2>${product.title}</h2>
        <p>${product.description}</p>
        <h3>Price: $${product.price}</h3>
      </div>
    `;
  })
  .catch(err => {
    console.log("Error:", err);
  });