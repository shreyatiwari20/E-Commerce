// load cart from localStorage (or start empty)
let cart = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

// render cart items into the table
function displayCartProduct() {
  let results = "";
  const cartProduct = document.getElementById("cart-product");

  cart.forEach((item) => {
    results += `
      <tr class="cart-item">
        <td></td>
        <td class="cart-image">
          <img
            src="${item.img.singleImage}"
            alt=""
            data-id="${item.id}"
            class="cart-product-image"
          />
          <i class="bi bi-x delete-cart" data-id="${item.id}"></i>
        </td>
        <td>${item.name}</td>
        <td>$${item.price.newPrice.toFixed(2)}</td>
        <td>${item.quantity}</td>
        <td>$${(item.price.newPrice * item.quantity).toFixed(2)}</td>
      </tr>
    `;
  });

  cartProduct.innerHTML = results;
  removeCartItem();
  cartProductRoute();
}

// clicking on product image sends you to its page
function cartProductRoute() {
  document.querySelectorAll(".cart-product-image").forEach((img) => {
    img.addEventListener("click", (e) => {
      localStorage.setItem("productId", Number(e.target.dataset.id));
      window.location.href = "single-product.html";
    });
  });
}

// delete an item and re-render
function removeCartItem() {
  const btns = document.querySelectorAll(".delete-cart");
  const countEl = document.querySelector(".header-cart-count");

  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      cart = cart.filter((item) => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(cart));
      countEl.textContent = cart.length;
      displayCartProduct();
      saveCartValues();
    });
  });
}

// update subtotal, total, and handle shipping option
function saveCartValues() {
  const subTotalEl = document.getElementById("subtotal");
  const cartTotalEl = document.getElementById("cart-total");
  const fastCargo = document.getElementById("fast-cargo");
  const fastCargoPrice = 15;

  let itemsTotal = cart.reduce(
    (sum, item) => sum + item.price.newPrice * item.quantity,
    0
  );

  subTotalEl.textContent = `$${itemsTotal.toFixed(2)}`;
  cartTotalEl.textContent = `$${itemsTotal.toFixed(2)}`;

  fastCargo.addEventListener("change", (e) => {
    const total = e.target.checked
      ? itemsTotal + fastCargoPrice
      : itemsTotal;
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
  });
}

// initial render + value calc
displayCartProduct();
saveCartValues();

// --------------------
// Button listeners
// --------------------

// ✅ “Proceed to checkout” → prompt for address, generate invoice, clear cart
const btnProceed = document.querySelector(".checkout .btn-lg");
if (btnProceed) {
  btnProceed.addEventListener("click", (e) => {
    e.preventDefault();

    // 1) Gather shipping info
    const customerName    = prompt("Enter your full name:");
    if (!customerName) return alert("Checkout cancelled.");

    const customerAddress = prompt("Enter your full shipping address:");
    if (!customerAddress) return alert("Checkout cancelled.");

    const customerEmail   = prompt("Enter your email address:");
    if (!customerEmail) return alert("Checkout cancelled.");

    // 2) Build the bill HTML
    let itemsHtml = "";
    let total = 0;
    cart.forEach(item => {
      const lineTotal = item.price.newPrice * item.quantity;
      total += lineTotal;
      itemsHtml += `
        <tr>
          <td>${item.name}</td>
          <td>${item.quantity}</td>
          <td>$${item.price.newPrice.toFixed(2)}</td>
          <td>$${lineTotal.toFixed(2)}</td>
        </tr>`;
    });

    const billHtml = `
      <html><head><title>Order Invoice</title>
        <style>
          body { font-family: sans-serif; padding: 2rem; }
          table { width: 100%; border-collapse: collapse; margin-top:1rem; }
          th, td { border: 1px solid #ccc; padding: 0.5rem; text-align:left; }
          th { background: #f4f4f4; }
        </style>
      </head><body>
        <h1>Invoice</h1>
        <p><strong>Name:</strong> ${customerName}</p>
        <p><strong>Address:</strong> ${customerAddress}</p>
        <p><strong>Email:</strong> ${customerEmail}</p>
        <table>
          <thead>
            <tr>
              <th>Product</th><th>Qty</th><th>Unit Price</th><th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            <tr>
              <td colspan="3" style="text-align:right"><strong>Grand Total</strong></td>
              <td><strong>$${total.toFixed(2)}</strong></td>
            </tr>
          </tbody>
        </table>
        <p style="margin-top:2rem;">Thank you for your purchase!</p>
      </body></html>`;

    // 3) Open a new window/tab with the invoice
    const invoiceWin = window.open("", "Invoice", "width=600,height=800");
    invoiceWin.document.write(billHtml);
    invoiceWin.document.close();

    // 4) Clear the cart and update header count
    localStorage.removeItem("cart");
    document.querySelector(".header-cart-count").textContent = 0;
  });
}

// “Update Cart” → redirect to shop page
const btnUpdate = document.querySelector(".update-coupon .btn-red");
if (btnUpdate) {
  btnUpdate.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "shop.html";
  });
}
