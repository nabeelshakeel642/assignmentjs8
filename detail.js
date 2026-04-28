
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