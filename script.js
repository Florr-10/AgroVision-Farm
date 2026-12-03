
// AGROVISION FARMS JAVASCRIPT

// MOBILE NAVIGATION

/* const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// SHOPPING CART

let cart = JSON.parse(localStorage.getItem("agroCart")) || [];

function saveCart() {
    localStorage.setItem("agroCart", JSON.stringify(cart));
}

function updateCart() {

    let total = 0;

    cart.forEach(function(item) {
        total += item.quantity;
    });

    document.getElementById("cartCount").textContent = total;
}

function addToCart(name, price) {

    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(name + " added to your cart!");
}

function showCart() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    let message = "YOUR AGROVISION CART\n\n";
    let total = 0;

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;

        message += item.name +
            " x " + item.quantity +
            " = GH₵ " + subtotal + "\n";

        total += subtotal;
    });

    message += "\nTotal: GH₵ " + total;

    alert(message);
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;

    document.getElementById("formMessage").textContent =
        "Thank you, " + name +
        "! Your message has been received in this demo.";

    contactForm.reset();

});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// INITIALIZE CART

updateCart(); */

// =========================================
// AGROVISION FARMS JAVASCRIPT
// =========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// =========================================
// SHOPPING CART
// =========================================

let cart = JSON.parse(localStorage.getItem("agroCart")) || [];

function saveCart() {

    localStorage.setItem("agroCart", JSON.stringify(cart));

}


function updateCart() {

    let total = 0;

    cart.forEach(function(item) {

        total += item.quantity;

    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {

        cartCount.textContent = total;

    }

}


function addToCart(name, price) {

    let existingProduct = cart.find(function(item) {

        return item.name === name;

    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            name: name,
            price: price,
            quantity: 1

        });

    }

    saveCart();

    updateCart();

    alert(name + " added to your cart!");

}


function showCart() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty.");

        return;

    }

    let message = "YOUR AGROVISION CART\n\n";

    let total = 0;

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;

        message += item.name +
            " x " + item.quantity +
            " = GH₵ " + subtotal + "\n";

        total += subtotal;

    });

    message += "\nTotal: GH₵ " + total;

    alert(message);

}


// =========================================
// PRODUCT DETAILS
// =========================================

const products = {

    maize: {

        name: "Quality Maize",

        description:
            "Carefully selected maize suitable for household consumption, food preparation and commercial use.",

        price: 250,

        category: "Grains and Cereals",

        unit: "Price per bag",

        image:
            "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=900"

    },


    vegetables: {

        name: "Fresh Vegetables",

        description:
            "Fresh agricultural produce suitable for healthy meals and everyday household use.",

        price: 80,

        category: "Fresh Produce",

        unit: "Price per basket",

        image:
            "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=900"

    },


    rice: {

        name: "Quality Rice",

        description:
            "Quality rice suitable for household consumption, restaurants and businesses.",

        price: 300,

        category: "Grains and Cereals",

        unit: "Price per bag",

        image:
            "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=900"

    }

};


// Get the selected product from the URL

const urlParameters = new URLSearchParams(window.location.search);

const selectedProduct = urlParameters.get("product");

const product = products[selectedProduct];


// Display the selected product

if (document.getElementById("detailName")) {

    if (product) {

        document.getElementById("detailName").textContent =
            product.name;

        document.getElementById("detailDescription").textContent =
            product.description;

        document.getElementById("detailPrice").textContent =
            "GH₵ " + product.price;

        document.getElementById("detailCategory").textContent =
            "Category: " + product.category;

        document.getElementById("detailUnit").textContent =
            "Unit: " + product.unit;

        document.getElementById("detailImage").src =
            product.image;

        document.getElementById("detailImage").alt =
            product.name;

        document.getElementById("detailCartButton")
            .addEventListener("click", function() {

                addToCart(product.name, product.price);

            });

    } else {

        document.getElementById("detailName").textContent =
            "Product Not Found";

        document.getElementById("detailDescription").textContent =
            "Please return to our products page and select a product.";

        document.getElementById("detailPrice").textContent = "";

        document.getElementById("detailCartButton").disabled = true;

    }

}


// =========================================
// CONTACT FORM
// =========================================

// 
/* const contactForm = document.getElementById("contactForm");

// if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + name +
            "! Your message has been received in this demo.";

        contactForm.reset();

    });

}*/
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const customerName = document.getElementById("customerName").value;
        const formMessage = document.getElementById("formMessage");

        formMessage.textContent =
            `Thank you, ${customerName}! Your message has been received.`;

        contactForm.reset();
    });
}


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// =========================================
// INITIALIZE CART
// =========================================

updateCart();
