// ================== Products Data ==================
let arrproduct = [
  { id: 1, title: "Velvet Bloom", price: 120, image: "images/product-2.png", category: "Perfume" },
  { id: 2, title: "Golden Rose", price: 150, image: "images/product-1.png", category: "Perfume" },
  { id: 3, title: "Ocean Breeze", price: 90, image: "images/product-6.png", category: "Mist" },
  { id: 4, title: "Mystic Oud", price: 200, image: "images/product-9.png", category: "Oud" },
  { id: 5, title: "Floral Mist", price: 170, image: "images/product-3.png", category: "Mist" },
  { id: 6, title: "Amber Light", price: 130, image: "images/product-4.png", category: "Perfume" },
  { id: 7, title: "Citrus Fresh", price: 110, image: "images/product-8.png", category: "Citrus" },
  { id: 8, title: "Royal Musk", price: 250, image: "images/product-5.png", category: "Musk" },
  { id: 9, title: "Night Bloom", price: 140, image: "images/product-7.png", category: "Perfume" },
];

// ================== LocalStorage ==================
let additem = JSON.parse(localStorage.getItem("productsInCart")) || [];
let favItems = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

// ================== Elements ==================
let allProducts = document.querySelector(".row-product");
let cartproduct_div = document.querySelector(".carts-product div");
let badge = document.querySelector(".badge");

// ================== Draw Products ==================
function drawItem(list = arrproduct) {
  let y = list
    .map((item) => {
      let inCart = additem.some((cartItem) => cartItem.id === item.id);
      let inFav = favItems.some((fav) => fav.id === item.id);

      return `
      <div class="col-12 col-md-4">
        <div class="card h-100 rounded-0 product-item rounded-1">
          <img src="${item.image}" class="card-img-top img-fluid bg-light" alt="${item.title}" />
          <div class="card-body text-center">
            <h2 class="h5">${item.title}</h2>
            <p class="mb-1">${item.price}$</p>
            <p class="text-muted">Category : ${item.category}</p>
            <div class="d-flex justify-content-center align-items-center">
              <i 
                class="fa-solid fa-heart heart-icon me-3" 
                data-id="${item.id}" 
                style="cursor: pointer; color: ${inFav ? "rgb(179, 17, 17)" : "black"};">
              </i>
              ${
                inCart
                  ? `<button type="button" class="btn " style="    background-color:rgb(179, 17, 17);color:white" onclick="removeFromCart(${item.id})">Remove From Cart</button>`
                  : `<button type="button" class="btn btnAdd" onclick="AddToCart(${item.id})">Add To Cart</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  allProducts.innerHTML = y;
}

drawItem();

// ================== Cart Functions ==================
function AddToCart(id) {
    // Check if the user is logged in
    let  userEmail = localStorage.getItem("emailInput");

    if (!userEmail) {
        window.location.href = "login.html"; 
        return; 
    }

    let choosenItem = arrproduct.find((item) => item.id === id);
    if (!choosenItem) return;

    if (!additem.some((item) => item.id === id)) {
        // Add the product to the cart array
        additem.push(choosenItem);
        // Save the updated cart array to localStorage
        localStorage.setItem("productsInCart", JSON.stringify(additem));
    }

    // Render the updated cart and product list
    renderCartDropdown();
    drawItem();
}

function removeFromCart(id) {
    additem = additem.filter((item) => item.id !== id);

    localStorage.setItem("productsInCart", JSON.stringify(additem));

    drawItem();

    renderCartDropdown();
}
// ================== Render Cart Dropdown ==================
function renderCartDropdown() {
  cartproduct_div.innerHTML = "";

  if (additem.length === 0) {
    cartproduct_div.innerHTML = "<p>Cart is empty</p>";
    badge.style.display = "none";
  } else {
    additem.forEach((item) => {
      cartproduct_div.innerHTML += `
        <div class="product mb-3 p-2 border rounded">
          <p class="mb-1">
            <span class="fw-bold">${item.title}</span> 
            Price: <span class="total" data-price="${item.price}">${item.price}</span>$
          </p>
          <div class="d-flex align-items-center justify-content-center counter">
            <button class="btn btn-sm btn-outline-secondary minus-btn">-</button>
            <span class="mx-2 fw-bold quantity">1</span>
            <button class="btn btn-sm btn-outline-secondary plus-btn">+</button>
          </div>
        </div>
      `;
    });

    badge.style.display = "flex";
    badge.innerHTML = additem.length;
  }

  attachEvents();
  updateCartTotal();
}

renderCartDropdown();

// ================== Plus & Minus ==================
function attachEvents() {
  document.querySelectorAll(".product").forEach((product) => {
    let minusBtn = product.querySelector(".minus-btn");
    let plusBtn = product.querySelector(".plus-btn");
    let quantitySpan = product.querySelector(".quantity");
    let totalSpan = product.querySelector(".total");

    let quantity = 1;
    let price = parseFloat(totalSpan.dataset.price);

    function updateTotal() {
      totalSpan.textContent = (quantity * price).toFixed(2);
      updateCartTotal(); 
    }

    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        quantity++;
        quantitySpan.textContent = quantity;
        updateTotal();
      });
    }

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        if (quantity > 1) {
          quantity--;
          quantitySpan.textContent = quantity;
          updateTotal();
        }
      });
    }
  });


  updateCartTotal();
}

// ================== Total Price ==================
function updateCartTotal() {
  let total = 0;
  document.querySelectorAll(".total").forEach((span) => {
    total += parseFloat(span.textContent);
  });
  let totalBox = document.getElementById("cartTotal");
  if (totalBox) {
    totalBox.textContent = total.toFixed(2) + "$";
  }
}

// ================== Toggle Cart ==================
let cartProducts = document.querySelector(".carts-product");
function display() {
  if (cartproduct_div.innerHTML.trim() !== "") {
    cartProducts.style.display =
      cartProducts.style.display === "block" ? "none" : "block";
  }
}

// ================== Search ==================
function searchProduct() {
  let type = document.getElementById("searchType").value; // name or category
  let input = document.getElementById("searchInput").value.toLowerCase();

  let filtered = arrproduct.filter((item) => {
    if (type === "name") {
      return item.title.toLowerCase().includes(input);
    } else if (type === "category") {
      return item.category.toLowerCase().includes(input);
    }
  });

  drawItem(filtered);
}

document.getElementById("searchBtn").addEventListener("click", searchProduct);
document.getElementById("searchInput").addEventListener("input", searchProduct);
document.getElementById("searchType").addEventListener("change", searchProduct);

// ================== Favorite (Heart) ==================
function toggleFavorite(id) {
  let product = arrproduct.find((item) => item.id === id);
  if (!product) return;

  let exists = favItems.some((item) => item.id === id);

  if (exists) {
    favItems = favItems.filter((item) => item.id !== id);
  } else {
    favItems.push(product);
  }

  localStorage.setItem("favoriteProducts", JSON.stringify(favItems));
  drawItem(); // update hearts color
}

// Event Delegation 
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("heart-icon")) {
    let id = parseInt(e.target.dataset.id);
    toggleFavorite(id);
  }
});


