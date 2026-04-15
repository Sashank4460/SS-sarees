// ---------- SAREE COLLECTION ----------
const sarees = [
  { name: "Silk Saree", img: "s1.jpg" },
  { name: "Cotton Saree", img: "s2.jpg" },
  { name: "Banarasi Saree", img: "s3.jpg" },
  { name: "Kanjeevaram Saree", img: "s4.jpg" },
  { name: "Chiffon Saree", img: "s5.jpg" },
  { name: "Georgette Saree", img: "s6.jpg" },
  { name: "Net Saree", img: "s7.jpg" },
  { name: "Designer Saree", img: "s8.jpg" },
  { name: "Linen Saree", img: "s9.jpg" },
  { name: "Printed Saree", img: "s10.jpg" }
];

let cart = [];

// Show toast notification
function showToast(message, duration = 2000) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// Update cart count badge
function updateCartBadge() {
  const cartCount = document.getElementById('cartCount');
  if (!cartCount) return;
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;
}

// Render all product cards
function renderSarees() {
  const container = document.getElementById("sareeList");
  if (!container) return;
  container.innerHTML = "";
  
  sarees.forEach((saree, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="img-wrapper"><img src="${saree.img}" alt="${saree.name}" loading="lazy"></div>
      <div class="card-content">
        <h3>${saree.name}</h3>
        <div class="price-tag">${saree.price}</div>
        <div class="qty-add">
          <input type="number" id="qty_${idx}" value="1" min="1" step="1">
          <button class="add-btn" data-index="${idx}"><i class="fas fa-plus-circle"></i> Add to Bag</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(btn.getAttribute('data-index'));
      addToCart(idx);
    });
  });
}

// Add item to cart with popup
function addToCart(index) {
  const qtyInput = document.getElementById(`qty_${index}`);
  let quantity = parseInt(qtyInput.value);
  if (isNaN(quantity) || quantity < 1) quantity = 1;
  
  const selectedSaree = sarees[index];
  const existingItem = cart.find(item => item.name === selectedSaree.name);
  
  if (existingItem) {
    existingItem.qty += quantity;
    showToast(`✨ Added ${quantity} more ${selectedSaree.name}! Total: ${existingItem.qty}`);
  } else {
    cart.push({
      name: selectedSaree.name,
      qty: quantity,
      price: selectedSaree.price
    });
    showToast(`✨ ${quantity} x ${selectedSaree.name} added to cart!`);
  }
  
  updateCartBadge();
  updateCartDisplay();
  
  // Visual feedback on button
  const btn = document.querySelector(`.add-btn[data-index='${index}']`);
  if (btn) {
    btn.style.transform = "scale(0.95)";
    setTimeout(() => { btn.style.transform = ""; }, 150);
  }
}

// Update cart sidebar
function updateCartDisplay() {
  const cartDiv = document.getElementById("cart");
  if (!cartDiv) return;
  
  if (cart.length === 0) {
    cartDiv.innerHTML = `<div class="cart-header"><i class="fas fa-shopping-bag"></i> Your Bag</div>
                         <div class="empty-cart-msg">✨ Your saree journey awaits ✨<br>Add a masterpiece</div>`;
    return;
  }
  
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  let cartHtml = `<div class="cart-header"><i class="fas fa-saree"></i> Your Selections (${totalItems} items)</div>`;
  
  cart.forEach((item, idx) => {
    cartHtml += `<p>
      <span><strong>${item.name}</strong> x ${item.qty}</span> 
      <span style="font-weight:600; color:#7A2E3B;">${item.price}</span>
      <button class="remove-item" data-index="${idx}"><i class="fas fa-trash-alt"></i></button>
    </p>`;
  });
  
  cartHtml += `<div style="margin-top: 15px; border-top: 2px solid #C9A03D; padding-top: 12px; font-weight:700; font-size:1.1rem; display:flex; justify-content:space-between;">
                <span>Total:</span>
                <span style="color:#7A2E3B;">${calculateTotal()}</span>
               </div>`;
  cartDiv.innerHTML = cartHtml;

  document.querySelectorAll('.remove-item').forEach(rmBtn => {
    rmBtn.addEventListener('click', (e) => {
      const idx = parseInt(rmBtn.getAttribute('data-index'));
      const removedItem = cart[idx];
      cart.splice(idx, 1);
      updateCartBadge();
      updateCartDisplay();
      showToast(`❌ Removed ${removedItem.name} from cart`);
      if (cart.length === 0) {
        document.getElementById("cart").style.display = "none";
      }
    });
  });
}

// Calculate total
function calculateTotal() {
  let total = 0;
  cart.forEach(item => {
    let priceStr = item.price.replace('₹', '').replace(/,/g, '');
    let numeric = parseInt(priceStr);
    if (!isNaN(numeric)) total += numeric * item.qty;
  });
  return `₹${total.toLocaleString('en-IN')}`;
}

// Toggle cart sidebar - RIGHT SIDE
function toggleCartSidebar() {
  const cartPanel = document.getElementById("cart");
  if (!cartPanel) return;
  
  if (cartPanel.style.display === "none" || cartPanel.style.display === "") {
    updateCartDisplay();
    cartPanel.style.display = "block";
  } else {
    cartPanel.style.display = "none";
  }
}

// Open order form
function openOrderForm() {
  if (cart.length === 0) {
    showToast("🛒 Your cart is empty! Add some beautiful sarees first", 2500);
    return;
  }
  const formModal = document.getElementById("userForm");
  formModal.style.display = "flex";
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
}

// Close form modal
function closeFormModal() {
  document.getElementById("userForm").style.display = "none";
}

// Send WhatsApp order
function sendWhatsAppOrder() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !phone) {
    showToast("🌸 Please enter your name and WhatsApp number", 2500);
    return;
  }
  
  if (cart.length === 0) {
    showToast("Your cart is empty. Add sarees before checkout", 2500);
    return;
  }

  let orderDetails = `🪔 *SS Sarees Order* 🪔\n\n👘 *Customer:* ${name}\n📞 *WhatsApp:* ${phone}`;
  if (email) orderDetails += `\n✉️ *Email:* ${email}`;
  orderDetails += `\n\n━━━━━━━━━━━━━━━\n*🛍️ ORDER SUMMARY*\n`;
  
  cart.forEach(item => {
    orderDetails += `➡️ ${item.name} — Qty: ${item.qty} — ${item.price}\n`;
  });
  orderDetails += `━━━━━━━━━━━━━━━\n💰 *Total Amount:* ${calculateTotal()}\n\n✨ *Thank you for choosing SS Sarees!* ✨\nWe'll confirm your exquisite sarees shortly.`;

  const encodedMsg = encodeURIComponent(orderDetails);
  // Use the phone number entered by customer
  const cleanPhone = phone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
  window.open(whatsappUrl, '_blank');
  
  showToast("✅ Opening WhatsApp! Your order will be sent", 2000);
  
  setTimeout(() => {
    cart = [];
    updateCartBadge();
    updateCartDisplay();
    closeFormModal();
    document.getElementById("cart").style.display = "none";
    showToast("🎉 Thank you for shopping with SS Sarees!", 2500);
  }, 1500);
}

// Scroll to products
function scrollToProducts() {
  const productSection = document.getElementById("sareeList");
  if (productSection) {
    productSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ========== EVENT LISTENERS ==========
document.addEventListener("DOMContentLoaded", () => {
  renderSarees();
  
  const cartDiv = document.getElementById("cart");
  if (cartDiv) cartDiv.style.display = "none";
  
  updateCartBadge();
  
  // Hero button
  const exploreBtn = document.getElementById("exploreHeroBtn");
  if (exploreBtn) exploreBtn.addEventListener("click", scrollToProducts);
  
  // Navigation links
  const shopLink = document.getElementById("shopNavLink");
  if (shopLink) shopLink.addEventListener("click", (e) => { e.preventDefault(); scrollToProducts(); });
  
  const collectionLink = document.getElementById("collectionNav");
  if (collectionLink) collectionLink.addEventListener("click", (e) => { e.preventDefault(); scrollToProducts(); });
  
  // Cart icon toggle
  const cartIcon = document.getElementById("cartIcon");
  if (cartIcon) cartIcon.addEventListener("click", toggleCartSidebar);
  
  // Checkout button
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) checkoutBtn.addEventListener("click", openOrderForm);
  
  // Close form
  const closeBtn = document.getElementById("closeFormBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeFormModal);
  
  // Send order
  const sendOrderBtn = document.getElementById("sendOrderBtn");
  if (sendOrderBtn) sendOrderBtn.addEventListener("click", sendWhatsAppOrder);
  
  // Click outside modal to close
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("userForm");
    if (e.target === modal) closeFormModal();
  });
});