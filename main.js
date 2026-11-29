// ===== EDIT: your WhatsApp number with country code, no + and no spaces =====
var PHONE = "201000000000";
var RESTAURANT = "Smash & Slice";

var cart = {};
function $(id) { return document.getElementById(id); }

function openWhatsApp(message) {
  window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message), "_blank");
}

// ---------- Order: every "+" button reads its data-name and data-price ----------
var buttons = document.querySelectorAll(".add");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var name = this.dataset.name;
    var price = Number(this.dataset.price);
    if (!cart[name]) cart[name] = { price: price, qty: 0 };
    cart[name].qty++;
    updateBar();
  });
}

function updateBar() {
  var count = 0, total = 0, items = [];
  for (var name in cart) {
    count += cart[name].qty;
    total += cart[name].qty * cart[name].price;
    items.push(cart[name].qty + " x " + name);
  }
  $("orderBar").className = count ? "show" : "";
  $("orderCount").textContent = count + (count === 1 ? " item" : " items");
  $("orderList").textContent = items.join(", ");
  $("orderTotal").textContent = total + " EGP";
}

$("sendOrder").addEventListener("click", function () {
  var address = prompt("Delivery address (or type: pickup)");
  if (address === null) return;
  var lines = [], total = 0;
  for (var name in cart) {
    lines.push("- " + cart[name].qty + " x " + name);
    total += cart[name].qty * cart[name].price;
  }
  openWhatsApp("New order from " + RESTAURANT + " website:\n" + lines.join("\n") +
               "\nTotal: " + total + " EGP\nAddress: " + address);
});

// ---------- Booking form ----------
var guests = document.querySelector("[name=guests]");
for (var g = 1; g <= 12; g++) {
  guests.add(new Option(g + (g === 1 ? " guest" : " guests"), g));
}
guests.value = 2;
document.querySelector("[name=date]").min = new Date().toISOString().slice(0, 10);

$("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  openWhatsApp("Table booking request:\nName: " + f.name.value + "\nPhone: " + f.phone.value +
               "\nDate: " + f.date.value + "\nTime: " + f.time.value + "\nGuests: " + f.guests.value);
});

// ---------- Small extras ----------
$("waLink").href = "https://wa.me/" + PHONE;
$("year").textContent = new Date().getFullYear();