/* =========================
   CART
========================= */

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const addButtons = document.querySelectorAll(".add-button");


/* =========================
   FORMAT RUPIAH
========================= */

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}


/* =========================
   TAMBAH PRODUK
========================= */

addButtons.forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();

    cartButton.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.08)" },
        { transform: "scale(1)" }
      ],
      {
        duration: 250
      }
    );

  });

});


/* =========================
   UPDATE CART
========================= */

function updateCart() {

  let total = 0;
  let totalItems = 0;

  cartItems.innerHTML = "";


  if (cart.length === 0) {

    cartItems.innerHTML = `
      <div class="empty-cart">
        <div>🛒</div>
        <p>Keranjang masih kosong</p>
      </div>
    `;

  }


  cart.forEach((item, index) => {

    const subtotal =
      item.price * item.quantity;

    total += subtotal;

    totalItems += item.quantity;


    const element = document.createElement("div");

    element.className = "cart-item";

    element.innerHTML = `

      <div>

        <h4>
          ${item.name}
        </h4>

        <p>
          ${item.quantity} ×
          ${formatRupiah(item.price)}
        </p>

      </div>

      <div>

        <strong>
          ${formatRupiah(subtotal)}
        </strong>

        <br>

        <button
          onclick="removeItem(${index})"
        >
          Hapus
        </button>

      </div>

    `;

    cartItems.appendChild(element);

  });


  cartCount.textContent = totalItems;

  cartTotal.textContent =
    formatRupiah(total);

}


/* =========================
   HAPUS ITEM
========================= */

function removeItem(index) {

  if (cart[index].quantity > 1) {

    cart[index].quantity--;

  } else {

    cart.splice(index, 1);

  }

  updateCart();

}


/* =========================
   OPEN CART
========================= */

cartButton.addEventListener("click", () => {

  cartOverlay.classList.add("show");

});


/* =========================
   CLOSE CART
========================= */

closeCart.addEventListener("click", () => {

  cartOverlay.classList.remove("show");

});


cartOverlay.addEventListener("click", event => {

  if (event.target === cartOverlay) {

    cartOverlay.classList.remove("show");

  }

});


/* =========================
   CATEGORY FILTER
========================= */

const categories =
  document.querySelectorAll(".category");

const products =
  document.querySelectorAll(".product-card");


categories.forEach(category => {

  category.addEventListener("click", () => {

    categories.forEach(button => {
      button.classList.remove("active");
    });

    category.classList.add("active");


    const selected =
      category.dataset.category;


    products.forEach(product => {

      const productCategory =
        product.dataset.category;


      if (
        selected === "all" ||
        selected === productCategory
      ) {

        product.style.display = "";

      } else {

        product.style.display = "none";

      }

    });

  });

});


/* =========================
   WHATSAPP CHECKOUT
========================= */

const checkout =
  document.getElementById("checkout");


checkout.addEventListener("click", () => {

  if (cart.length === 0) {

    alert("Keranjang masih kosong!");

    return;

  }


  let message =
    "Halo Seblak Nampol! 👋%0A%0A";

  message +=
    "*Saya ingin memesan:*%0A";


  let total = 0;


  cart.forEach(item => {

    const subtotal =
      item.price * item.quantity;

    total += subtotal;


    message +=
      `• ${item.name} x${item.quantity} = ${formatRupiah(subtotal)}%0A`;

  });


  message +=
    `%0A*Total: ${formatRupiah(total)}*%0A`;

  message +=
    "%0AMohon konfirmasi pesanannya ya 🙏";


  /*
    GANTI NOMOR INI DENGAN NOMOR
    WHATSAPP PEMILIK SEBLAK
  */

  const phone =
    "6281234567890";


  const url =
    `https://wa.me/${phone}?text=${message}`;


  window.open(url, "_blank");

});