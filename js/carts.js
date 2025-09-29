

let allProducts = document.querySelector(".row-product");
let productInCart = JSON.parse(localStorage.getItem("productsInCart")) || [];
const cartTotalOutput = document.getElementById("cartTotal");


// Function to update the grand total of all products
function updateCartTotal() {
  let sum = 0;
  document.querySelectorAll(".product .total").forEach((span) => {
    // We need to get the quantity for each item
    const productEl = span.closest(".product");
    const quantitySpan = productEl.querySelector(".quantity");
    const quantity = parseInt(quantitySpan.textContent) || 1;
    const price = parseFloat(span.dataset.price);

    sum += price * quantity;
  });
  if (cartTotalOutput) {
    cartTotalOutput.textContent = sum.toFixed(2);
  }
}


// Function to draw products on the cart page
function drawCartProducts(products) {
  if (products.length === 0) {
    allProducts.innerHTML = `
      <div class="col-12">
        <p class="text-center text-muted">No products in cart.</p>
      </div>`;
    updateCartTotal(); // Update total to 0
    return;
  }

  // Draw the products
  let y = products
    .map((item) => {
      // Ensure each product card has a data-id attribute
      return `
        <div class="col-12 col-md-6 mb-3 product" data-id="${item.id}">
          <div class="card d-flex flex-row align-items-center p-3 shadow-sm border-1 border-light rounded-2">
            <img src="${item.image}" class="img-fluid rounded" style="width:120px; height:120px; object-fit:cover;">
            <div class="ms-3 flex-grow-1">
              <h5 class="card-title mb-1">${item.title}</h5>
              <p class="text-muted mb-2"> Category: ${item.category}</p>
              <p class="text-muted">Price: <span class="total" data-price="${item.price}">${item.price}</span>$</p>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="counter d-flex align-items-center me-2 ">
                  <button class="btn btn-sm btn-outline-secondary minus-btn">-</button>
                  <span class="mx-2 fw-bold quantity">1</span>
                  <button class="btn btn-sm btn-outline-secondary plus-btn">+</button>
                </div>
                <button type="button" class="btn btn-danger remove-btn" onclick="removeFromCart(${item.id})">Remove From Cart</button>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  allProducts.innerHTML = y;

  // Add event listeners for the plus and minus buttons
  document.querySelectorAll(".product").forEach((product) => {
    const minusBtn = product.querySelector(".minus-btn");
    const plusBtn = product.querySelector(".plus-btn");
    const quantitySpan = product.querySelector(".quantity");
    const totalSpan = product.querySelector(".total");

    let quantity = 1;
    const price = parseFloat(totalSpan.dataset.price);

    function updateTotal() {
      totalSpan.textContent = (quantity * price).toFixed(2);
      updateCartTotal(); // Update grand total after each change
    }

    plusBtn.addEventListener("click", () => {
      quantity++;
      quantitySpan.textContent = quantity;
      updateTotal();
    });

    minusBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    });
  });

  // Calculate and display initial total price
  updateCartTotal();
}

// Function to remove product from cart and update localStorage
function removeFromCart(id) {
  let updatedCart = productInCart.filter((item) => item.id !== id);
  localStorage.setItem("productsInCart", JSON.stringify(updatedCart));
  productInCart = updatedCart;
  drawCartProducts(productInCart); // Re-draw the products to update the view
}

// Initial call to draw the products on page load
drawCartProducts(productInCart);



// fav icon
 let favItems = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

  let favContainer = document.querySelector(".fav-product");

  function drawFavorites() {
    if (favItems.length === 0) {
      favContainer.innerHTML = "<p class='text-center'>No favorites yet </p>";
      return;
    }

    favContainer.innerHTML = favItems.map(item => `
      <div class="col-12 col-md-4">
        <div class="card h-100 rounded-0 product-item rounded-1">
          <img src="${item.image}" class="card-img-top img-fluid bg-light" alt="${item.title}" />
          <div class="card-body text-center">
            <h2 class="h5">${item.title}</h2>
            <p class="mb-1">${item.price}$</p>
            <p class="text-muted">Category : ${item.category}</p>
            <i 
              class="fa-solid fa-heart text-danger heart-icon" 
              style="cursor:pointer;" 
              onclick="removeFromFavorites(${item.id})">
            </i>
          </div>
        </div>
      </div>
    `).join("");
  }

  function removeFromFavorites(id) {
    favItems = favItems.filter(item => item.id !== id);
    localStorage.setItem("favoriteProducts", JSON.stringify(favItems));
    drawFavorites();
  }

  drawFavorites();
