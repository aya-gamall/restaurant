// ===== EDIT: your WhatsApp number with country code, no + and no spaces =====
var PHONE = "201000000000";
var RESTAURANT = "Smash & Slice";

var cart = {};

function $(id) {
  return document.getElementById(id);
}

function openWhatsApp(message) {
  window.open(
    "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message),
    "_blank",
    "noopener"
  );
}

// ---------- Order: every "+" button reads its data-name and data-price ----------
var buttons = document.querySelectorAll(".add");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var name = this.dataset.name;
    var price = Number(this.dataset.price) || 0;
    if (!name) return;

    if (!cart[name]) {
      cart[name] = { price: price, qty: 0 };
    }
    cart[name].qty += 1;
    updateBar();
  });
}

function updateBar() {
  var count = 0;
  var total = 0;
  var items = [];

  for (var name in cart) {
    if (!Object.prototype.hasOwnProperty.call(cart, name)) continue;
    count += cart[name].qty;
    total += cart[name].qty * cart[name].price;
    items.push(cart[name].qty + " x " + name);
  }

  var bar = $("orderBar");
  if (bar) {
    bar.classList.toggle("show", count > 0);
    if (count > 0 && getComputedStyle(bar).display === "none") {
      bar.style.display = "flex";
    } else if (count === 0 && bar.style.display === "flex") {
      bar.style.display = "";
    }
  }

  if ($("orderCount")) {
    $("orderCount").textContent = count + (count === 1 ? " item" : " items");
  }
  if ($("orderList")) {
    $("orderList").textContent = items.join(", ");
  }
  if ($("orderTotal")) {
    $("orderTotal").textContent = total + " EGP";
  }
}

var sendOrderBtn = $("sendOrder");
if (sendOrderBtn) {
  sendOrderBtn.addEventListener("click", function () {
    var names = Object.keys(cart);
    if (!names.length) return;

    var address = prompt("Delivery address (or type: pickup)");
    if (address === null) return;

    var lines = [];
    var total = 0;

    for (var i = 0; i < names.length; i++) {
      var name = names[i];
      var item = cart[name];
      lines.push("- " + item.qty + " x " + name);
      total += item.qty * item.price;
    }

    var message =
      "New order from " + RESTAURANT + " website:\n" +
      lines.join("\n") +
      "\nTotal: " + total + " EGP\nAddress: " + address;

    openWhatsApp(message);
  });
}

// ---------- Booking form ----------
var guests = document.querySelector("[name=guests]");
if (guests) {
  for (var g = 1; g <= 12; g++) {
    guests.add(new Option(g + (g === 1 ? " guest" : " guests"), g));
  }
  guests.value = 2;
}

var dateInput = document.querySelector("[name=date]");
if (dateInput) {
  dateInput.min = new Date().toISOString().slice(0, 10);
}

var bookForm = $("bookForm");
if (bookForm) {
  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var bookingMsg =
      "Table booking request:\n" +
      "Name: " + f.name.value + "\n" +
      "Phone: " + f.phone.value + "\n" +
      "Date: " + f.date.value + "\n" +
      "Time: " + f.time.value + "\n" +
      "Guests: " + f.guests.value;

    openWhatsApp(bookingMsg);
  });
}

// ---------- Small extras ----------
if ($("waLink")) {
  $("waLink").href = "https://wa.me/" + PHONE;
}
if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}