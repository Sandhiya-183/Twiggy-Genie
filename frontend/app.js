const API = "http://127.0.0.1:8000";

async function loadRestaurants() {
    const container = document.getElementById("restaurants");

    try {
        const response = await fetch(`${API}/api/restaurants`);
        const data = await response.json();

        container.innerHTML = "";

        data.forEach(r => {
            container.innerHTML += `
                <div class="restaurant-card">
                    <h3>${r.name}</h3>
                    <p>📍 ${r.city}</p>
                    <p>🍽️ ${r.cuisine}</p>
                    <p>⭐ ${r.rating}</p>
                    <p>🟢 Open</p>
                    <button onclick="viewMenu('${r.id}')">
                        View Menu
                    </button>
                </div>
            `;
        });
    } catch (error) {
        container.innerText = "Unable to load restaurants.";
    }
}

async function viewMenu(id) {
    const menu = document.getElementById("menu");

    try {
        const response = await fetch(
            `${API}/api/restaurants/${id}/menu`
        );
        const data = await response.json();

        menu.innerHTML = `
            <h3>${data.restaurant.name}</h3>
            <div class="food-grid"></div>
        `;

        const grid = menu.querySelector(".food-grid");

        data.dishes.forEach(d => {
            grid.innerHTML += `
                <div class="food-card">
                    <h3>🍽️ ${d.name}</h3>
                    <p>₹${d.price}</p>
                    
                    <button onclick="addToCart('${d.name}', ${d.price})">Add to Cart</button>
                </div>
            `;
        });

        menu.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        menu.innerText = "Unable to load menu.";
    }
}
let availableFoods = [];

async function loadFoodRecommendations() {
    try {
        const response = await fetch(`${API}/api/restaurants`);
        const data = await response.json();

        availableFoods = [];
for (const restaurant of data) {
            const menuResponse = await fetch(
                `${API}/api/restaurants/${restaurant.id}/menu`
            );

            const menuData = await menuResponse.json();

            menuData.dishes.forEach(dish => {
               availableFoods.push({
    name: dish.name,
    price: dish.price,
    veg_type: dish.veg_type
});
            });
        }
    } catch (error) {
        console.log("Unable to load food recommendations", error);
    }
}

loadFoodRecommendations();

document.getElementById("loadBtn")
    .addEventListener("click", loadRestaurants);
    const cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    alert(name + " added to cart!");
}
document.getElementById("cartBtn").addEventListener("click", () => {
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerText = "Your cart is empty.";
        return;
    }

    cartItems.innerHTML = cart.map((item, index) =>
        `<p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>
        </p>`
    ).join("");

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price), 0
    );

    cartItems.innerHTML += `<h3>Total: ₹${total.toFixed(2)}</h3>`;
});

function removeItem(index) {
    cart.splice(index, 1);
    document.getElementById("cartBtn").click();
}
document.getElementById("orderBtn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully!");
        cart.length = 0;
        document.getElementById("cartItems").innerHTML = "";
    }
});
document.getElementById("recommendBtn").addEventListener("click", function () {
    const budget = Number(document.getElementById("budget").value);
    const preference = document.getElementById("foodPreference").value;
    const result = document.getElementById("recommendation");

    if (budget <= 0) {
        result.textContent = "Please enter a valid budget.";
        return;
    }

    const matches = availableFoods.filter(food =>
        Number(food.price) <= budget &&
        (preference === "veg"
            ? food.veg_type === "veg"
            : food.veg_type === "non-veg" || food.veg_type === "nonveg")
    );

    if (matches.length === 0) {
        result.textContent = "No food available for your preference and budget.";
    } else {
        const food = matches[Math.floor(Math.random() * matches.length)];

        result.textContent =
            "🍽️ Recommended Food: " + food.name + " - ₹" + food.price;
    }
});
document.getElementById("sendChat").addEventListener("click", function () {
    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");
    const message = input.value.trim();
    const text = message.toLowerCase();

    if (message === "") return;

    const userMsg = document.createElement("p");
    userMsg.textContent = "You: " + message;
    messages.appendChild(userMsg);

    const botMsg = document.createElement("p");
    const amount = text.match(/\d+/);

    if (amount) {
        const budget = Number(amount[0]);
        const nonveg = /non[\s-]*veg/.test(text);
        const preference = nonveg ? "nonveg" : "veg";

        const matches = availableFoods.filter(food => {
            const type = String(food.veg_type)
                .toLowerCase().replace(/[\s-]/g, "");

            return Number(food.price) <= budget &&
                type === preference;
        });

        if (matches.length > 0) {
            const food = matches[Math.floor(Math.random() * matches.length)];
            botMsg.textContent = "Genie: Try " + food.name +
                " for ₹" + food.price + "!";
        } else {
            botMsg.textContent = "Genie: No food available within your budget.";
        }
    } else if (text.includes("hello") || text === "hi") {
        botMsg.textContent = "Genie: Hello! Welcome to Twiggy Genie!";
    } else {
        botMsg.textContent = "Genie: Enter your budget and preference. Example: budget 200 veg";
    }

    messages.appendChild(botMsg);
    input.value = "";
});