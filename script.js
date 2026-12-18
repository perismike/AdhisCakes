// Initial Demo Orders for Tracking
const defaultOrders = {
  "AC-1001": {
    name: "Demo Customer",
    type: "Birthday Cake (2kg Red Velvet)",
    step: 3,
    status: "Out for Delivery — Rider is on the way!"
  }
};

// Load saved orders from localStorage or use default
let orders = JSON.parse(localStorage.getItem("adhiscakes_orders")) || defaultOrders;

// Booking Form Submission
const bookingForm = document.getElementById("bookingForm");
const confirmationBox = document.getElementById("bookingConfirmation");
const generatedTrackingId = document.getElementById("generatedTrackingId");
const whatsappConfirmLink = document.getElementById("whatsappConfirmLink");

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const type = document.getElementById("cakeType").value;
  const flavor = document.getElementById("cakeFlavor").value.trim();
  const size = document.getElementById("cakeSize").value.trim();
  const date = document.getElementById("deliveryDate").value;
  const location = document.getElementById("deliveryLocation").value.trim();
  const notes = document.getElementById("cakeNotes").value.trim();

  // Generate unique tracking ID
  const trackingId = "AC-" + Math.floor(1000 + Math.random() * 9000);

  // Save order locally
  orders[trackingId] = {
    name: name,
    type: `${type} (${size}, ${flavor})`,
    step: 1,
    status: "Order Received — Waiting for bakery confirmation."
  };
  localStorage.setItem("adhiscakes_orders", JSON.stringify(orders));

  // Build WhatsApp message for 0750878083
  const waMessage = `Hello AdhisCakes! I would like to confirm my order:%0A` +
    `*Tracking ID:* ${trackingId}%0A` +
    `*Name:* ${name}%0A` +
    `*Phone:* ${phone}%0A` +
    `*Type:* ${type}%0A` +
    `*Flavor:* ${flavor}%0A` +
    `*Size/Qty:* ${size}%0A` +
    `*Delivery Date:* ${date}%0A` +
    `*Location:* ${location}%0A` +
    `*Notes:* ${notes || "None"}`;

  generatedTrackingId.textContent = trackingId;
  whatsappConfirmLink.href = `https://wa.me/254750878083?text=${waMessage}`;
  confirmationBox.classList.remove("hidden");

  bookingForm.reset();
});

// Gallery Default Items
const defaultGallery = [
  {
    title: "Elegant Wedding Cake",
    category: "Wedding Cake",
    img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Berry Birthday Drip Cake",
    category: "Birthday Cake",
    img: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Swirled Buttercream Cupcakes",
    category: "Cupcakes & Pastries",
    img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Warm Glazed Cinnamon Rolls",
    category: "Cupcakes & Pastries",
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
  }
];

let galleryItems = JSON.parse(localStorage.getItem("adhiscakes_gallery")) || defaultGallery;
const galleryGrid = document.getElementById("galleryGrid");

function renderGallery() {
  galleryGrid.innerHTML = "";
  galleryItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="gallery-item-info">
        <span>${item.category}</span>
        <h4>${item.title}</h4>
      </div>
    `;
    galleryGrid.appendChild(div);
  });
}

renderGallery();

// Post New Work to Gallery
const galleryForm = document.getElementById("galleryForm");
galleryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("postTitle").value.trim();
  const category = document.getElementById("postCategory").value;
  const fileInput = document.getElementById("postImage");
  const file = fileInput.files[0];

  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const newItem = {
      title: title,
      category: category,
      img: event.target.result
    };
    galleryItems.unshift(newItem);
    localStorage.setItem("adhiscakes_gallery", JSON.stringify(galleryItems));
    renderGallery();
    galleryForm.reset();
  };
  reader.readAsDataURL(file);
});

// Delivery Tracking Logic
const trackBtn = document.getElementById("trackBtn");
const trackingInput = document.getElementById("trackingInput");
const trackingResult = document.getElementById("trackingResult");
const trackingError = document.getElementById("trackingError");
const trackOrderInfo = document.getElementById("trackOrderInfo");
const trackStatusText = document.getElementById("trackStatusText");

trackBtn.addEventListener("click", function () {
  const id = trackingInput.value.trim().toUpperCase();
  const order = orders[id];

  // Reset steps
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`step-${i}`).classList.remove("active");
  }

  if (order) {
    trackingError.classList.add("hidden");
    trackingResult.classList.remove("hidden");
    trackOrderInfo.textContent = `${id} — ${order.type} for ${order.name}`;
    trackStatusText.textContent = order.status;

    for (let i = 1; i <= order.step; i++) {
      document.getElementById(`step-${i}`).classList.add("active");
    }
  } else {
    trackingResult.classList.add("hidden");
    trackingError.classList.remove("hidden");
  }
});