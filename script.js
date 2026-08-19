
const menu = [
    { id: 1, title: "Zinger Burger", price: 350, category: "Fast Food", isAvailable: true },
    { id: 2, title: "Chicken Karahi", price: 1200, category: "Desi", isAvailable: true },
    { id: 3, title: "Fries", price: 150, category: "Fast Food", isAvailable: false },
    { id: 4, title: "Club Sandwich", price: 400, category: "Fast Food", isAvailable: true },
    { id: 5, title: "Beef Seekh Kebab", price: 800, category: "Desi", isAvailable: true }
];

let cart = [];

const menuGrid = document.querySelector("#menu-grid");
const cartItemsContainer = document.querySelector("#cart-items");
const subtotalEl = document.querySelector("#subtotal-val");
const deliveryEl = document.querySelector("#delivery-val");
const grandTotalEl = document.querySelector("#grand-val");
const checkoutBtn = document.querySelector("#checkout-btn");

function renderMenu(itemsToRender) {
    menuGrid.innerHTML = "";
    
    itemsToRender.forEach(item => {
        const card = document.createElement("div");
        card.className = "food-card";
        card.innerHTML = `
            <div>
                <h3>${item.title}</h3>
                <span class="badge">${item.category}</span>
                <p class="price">${item.price} PKR</p>
            </div>
            <button class="add-btn" ${!item.isAvailable ? "disabled" : ""} onclick="addToCart(${item.id})">
                ${item.isAvailable ? "Add to Cart" : "Out of Stock"}
            </button>
        `;
        menuGrid.appendChild(card);
    });
}

function addToCart(itemId) {
    const selectedItem = menu.find(item => item.id === itemId);
    if (selectedItem) {
        cart.push(selectedItem);
        updateCartUI();
    }
}

function calculateDelivery(subtotal) {
    if (subtotal === 0) return 0;
    if (subtotal >= 1500) return 0; // Free delivery over 1500 PKR
    return 150;
}

function updateCartUI() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<li class="empty-msg">Cart is empty! Add items from menu.</li>`;
        checkoutBtn.disabled = true;
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "cart-item";
            li.innerHTML = `
                <span>${item.title}</span>
                <span>${item.price} PKR</span>
            `;
            cartItemsContainer.appendChild(li);
        });
        checkoutBtn.disabled = false;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const deliveryFee = calculateDelivery(subtotal);
    const grandTotal = subtotal + deliveryFee;

    subtotalEl.textContent = `${subtotal} PKR`;
    deliveryEl.textContent = `${deliveryFee} PKR ${deliveryFee === 0 && subtotal > 0 ? '(Free)' : ''}`;
    grandTotalEl.textContent = `${grandTotal} PKR`;
}

document.querySelector("#filter-all").addEventListener("click", () => renderMenu(menu));
document.querySelector("#filter-fastfood").addEventListener("click", () => {
    const fastFood = menu.filter(item => item.category === "Fast Food");
    renderMenu(fastFood);
});
document.querySelector("#filter-desi").addEventListener("click", () => {
    const desi = menu.filter(item => item.category === "Desi");
    renderMenu(desi);
});

checkoutBtn.addEventListener("click", () => {
    alert("Order Placed Successfully! Your food is being prepared.");
    cart = [];
    updateCartUI();
});

renderMenu(menu);