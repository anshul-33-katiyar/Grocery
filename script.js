// // alert(" Welcome to Grocery Store ");
 

// let modeBtn = document.querySelector("#mood");
// let currMode = "light";

// modeBtn.addEventListener("click", function () {

//   console.log("You have clicked the button");

//   if (currMode === "light") {
//     currMode = "dark";
//     document.querySelector("body").style.backgroundColor = "black";
//     modeBtn.innerHTML = "Light Mode";
//   } else {
//     currMode = "light";
//     document.querySelector("body").style.backgroundColor = "white";
//     modeBtn.innerHTML = "Dark Mode";
//   }
// });
 
 

//   let ac =document.querySelector(".account");
//   ac.setAttribute("title" , "account");
  
//   let ord = document.querySelector(".orders");
//   ord.setAttribute("title","order")
 
 

  
// const toggleBtn = document.getElementById("toggleBtn");
// const sidebar = document.getElementById("sidebar");
// const mainContent = document.querySelector(".main-content");

// toggleBtn.addEventListener("click", () => {
//   sidebar.classList.toggle("active");
//   mainContent.classList.toggle("shift");
//   toggleBtn.addEventListener("mouseover",()=>{
//     toggleBtn.style.cursor="pointer";
//     sidebar.classList.toggle("active");
//     mainContent.classList.toggle("shift");
//      toggleBtn.addEventListener("mouseout",()=>{
//     // toggleBtn.style.cursor="pointer";
//     sidebar.classList.toggle("active");
//     mainContent.classList.toggle("shift");
//   });
// });

// });



// // -----------------------------------------------------
//  const cart = [];
//     const cartBtn = document.getElementById('cartBtn');
//     const cartModal = document.getElementById('cartModal');
//     const closeCart = document.getElementById('closeCart');
//     const cartItems = document.getElementById('cartItems');
//     const cartTotal = document.getElementById('cartTotal');
//     const cartCount = document.getElementById('cartCount');
//     const addButtons = document.querySelectorAll('.add-btn');
//     const buyButtons = document.querySelectorAll('.buy-btn');
//     const checkoutBtn = document.getElementById('checkoutBtn');
//       // ADD TO CART button
//     addButtons.forEach(button => {
//       button.addEventListener('click', (e) => {
//         const productCard = e.target.parentElement;
//         const id = productCard.dataset.id;
//         const name = productCard.dataset.name;
//         const price = parseFloat(productCard.dataset.price);

//         const existing = cart.find(item => item.id === id);
//         if (existing) {
//           existing.qty++;
//         } else {
//           cart.push({ id, name, price, qty: 1 });
//         }
//         updateCart();
//         alert(`✅ Added to Cart!\n\nYou added: ${name}\nPrice: ₹${price}`);
//       });

//     });

    

  
//     // BUY NOW button (single product)
//     buyButtons.forEach(button => {
//       button.addEventListener('click', (e) => {
//         const productCard = e.target.parentElement;
//         const name = productCard.dataset.name;
//         const price = productCard.dataset.price;
//         alert(`✅ Purchase Successful!\n\nYou bought: ${name}\nPrice: ₹${price}`);
//       });
//     });

//     cartBtn.addEventListener('click', () => {
//       cartModal.style.display = 'flex';
//       renderCart();
//     });

//     closeCart.addEventListener('click', () => {
//       cartModal.style.display = 'none';
//     });

//     checkoutBtn.addEventListener('click', () => {
//       if (cart.length === 0) {
//         alert("Your cart is empty!");
//         return;
//       }
//       let message = "✅ Purchase Successful!\n\nItems:\n";
//       cart.forEach(item => {
//         message += `${item.name} (4x${item.qty}) - ₹${item.price * item.qty}\n`;
//       });
//       message += "\nThank you for your purchase!";
//       alert(message);
//       cart.length = 0; // empty cart
//       updateCart();
//       cartModal.style.display = 'none';
//     });

//     function updateCart() {
//       const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
//       cartCount.textContent = totalQty;
//       renderCart();
//     }

//     function renderCart() {
//       cartItems.innerHTML = '';
//       let total = 0;

//       if (cart.length === 0) {
//         cartItems.innerHTML = '<p>No items added yet.</p>';
//       } else {
//         cart.forEach(item => {
//           total += item.price * item.qty;

//           const div = document.createElement('div');
//           div.classList.add('cart-item');
//           div.innerHTML = `
//             <span>${item.name}</span>
//             <div class="qty-controls">
//               <button onclick="decreaseQty('${item.id}')">-</button>
//               <span>${item.qty}</span>
//               <button onclick="increaseQty('${item.id}')">+</button>
//             </div>
//             <span>₹${item.price * item.qty}</span>
//           `;
//           cartItems.appendChild(div);
//         });
//       }

//       cartTotal.textContent = 'Total: ₹' + total;
//     }

//     window.increaseQty = (id) => {
//       const item = cart.find(p => p.id === id);
//       if (item) item.qty++;
//       updateCart();
//     };

//     window.decreaseQty = (id) => {
//       const item = cart.find(p => p.id === id);
//       if (item) {
//         item.qty--;
//         if (item.qty <= 0) {
//           const index = cart.findIndex(p => p.id === id);
//           cart.splice(index, 1);
//         }
//       }
//       updateCart();
//     };

















// --------------------- MODE SWITCH -------------------------
const modeBtn = document.querySelector("#mood");
let currMode = "light";

modeBtn.addEventListener("click", () => {
  const body = document.body;
  currMode = currMode === "light" ? "dark" : "light";

  body.style.backgroundColor = currMode === "light" ? "white" : "black";
  modeBtn.textContent = currMode === "light" ? "Dark Mode" : "Light Mode";

  console.log("Theme changed:", currMode);
});


// --------------------- TOOLTIP SETUP -------------------------
document.querySelector(".account").setAttribute("title", "Account");
document.querySelector(".orders").setAttribute("title", "Orders");


// --------------------- SIDEBAR TOGGLE -------------------------
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");
const mainContent = document.querySelector(".main-content");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  mainContent.classList.toggle("shift");
});

toggleBtn.addEventListener("mouseover", () => {
  toggleBtn.style.cursor = "pointer";
});


// --------------------- CART SYSTEM -------------------------
const cart = [];
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");


// ADD TO CART + BUY NOW using event delegation
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    const product = extractProductData(e.target);
    addToCart(product);
  }

  if (e.target.classList.contains("buy-btn")) {
    const product = extractProductData(e.target);
    alert(`✅ Purchase Successful!\n\nYou bought: ${product.name}\nPrice: ₹${product.price}`);
  }
});

function extractProductData(btn) {
  const card = btn.closest("[data-id]");
  return {
    id: card.dataset.id,
    name: card.dataset.name,
    price: parseFloat(card.dataset.price)
  };
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  alert(`Added to Cart: ${product.name}`);
  updateCart();
}


// --------------------- CART MODAL -------------------------
cartBtn.addEventListener("click", () => {
  cartModal.style.display = "flex";
  renderCart();
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});


// --------------------- CHECKOUT -------------------------
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return alert("Your cart is empty!");

  let message = "✅ Purchase Successful!\n\nItems:\n";
  cart.forEach(item => {
    message += `${item.name} (x${item.qty}) - ₹${item.price * item.qty}\n`;
  });

  alert(message);

  cart.length = 0;
  updateCart();
  cartModal.style.display = "none";
});


// --------------------- CART RENDER & UPDATE -------------------------
function updateCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>No items added yet.</p>";
  } else {
    cart.forEach(item => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name}</span>
        <div class="qty-controls">
          <button class="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button class="inc" data-id="${item.id}">+</button>
        </div>
        <span>₹${item.price * item.qty}</span>
      `;

      cartItems.appendChild(div);
    });
  }

  cartTotal.textContent = "Total: ₹" + total;
}


// --------------------- QTY BUTTONS (event delegation) -------------------------
cartItems.addEventListener("click", (e) => {
  const id = e.target.dataset.id;

  if (!id) return;

  if (e.target.classList.contains("inc")) increaseQty(id);
  if (e.target.classList.contains("dec")) decreaseQty(id);
});

function increaseQty(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  updateCart();
}

function decreaseQty(id) {
  const index = cart.findIndex(i => i.id === id);
  if (index !== -1) {
    cart[index].qty--;
    if (cart[index].qty <= 0) cart.splice(index, 1);
  }
  updateCart();
}

 
 