
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let products = [];
let quantity = 1;
let currentProduct;




fetch("/api/products")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        products = data;

        displayProducts();
        displayProductDetails();

    })
    .catch(function(error) {
        console.log("Error loading products:", error);
    });




function displayProducts() {

    let list = document.getElementById("product-list");

    if (list) {

        list.innerHTML = products.map(function(product) {

            return `
                <div class="product-card">

                    <a class="product-link"
                       href="product.html?id=${product.id}">

                        <div class="product-image">
                            <img src="${product.image}"
                                 alt="${product.name}">
                        </div>

                        <p>${product.name}</p>
                        <h3>Rs. ${product.price}</h3>

                    </a>

                    <button class="add-cart-button"
                            onclick="addToCart(${product.id}, 1)">
                        ADD TO CART
                    </button>

                </div>
            `;

        }).join("");

    }
}




function displayProductDetails() {

    

    let heading = document.getElementById("product-name");

    if (heading) {

        let params = new URLSearchParams(window.location.search);

        let id = Number(params.get("id")) || 1;

        fetch("/api/products/" + id)
            .then(function(response) {

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })
            .then(function(data) {

                currentProduct = data;

                heading.innerHTML = currentProduct.name;

                document.getElementById("product-price").innerHTML =
                    "Rs. " + currentProduct.price;

                document.getElementById("main-image").src =
                    currentProduct.image;

            })
            .catch(function(error) {
                heading.innerHTML = "Unable to load product";
                console.log(error);
            });

    }
}



function increaseQuantity() {

    quantity++;

    document.getElementById("quantity").innerHTML = quantity;

}

function decreaseQuantity() {

    if (quantity > 1) {
        quantity--;
    }

    document.getElementById("quantity").innerHTML = quantity;

}




function addCurrentProduct() {

    if (currentProduct) {

        addToCart(currentProduct.id, quantity);

    }

}




function addToCart(id, amount) {

    let product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        return;
    }

    let existing = cart.find(function(item) {
        return item.id === id;
    });

    if (existing) {

        existing.quantity += amount;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: amount
        });

    }

    saveCart();

    alert("Product added to cart!");

}




function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}




function updateCartCount() {

    let count = cart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);

    let counter = document.getElementById("cart-count");

    if (counter) {
        counter.innerHTML = count;
    }

}



function displayCart() {

    let container = document.getElementById("cart-items");

    if (!container) {
        return;
    }

    if (cart.length === 0) {

        container.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        container.innerHTML = cart.map(function(item) {

            return `
                <div class="cart-item">

                    <img src="${item.image}" alt="${item.name}">

                    <div>

                        <h3>${item.name}</h3>

                        <p>Rs. ${item.price}</p>

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                        <p>Subtotal: Rs. ${item.price * item.quantity}</p>

                        <button onclick="removeItem(${item.id})">
                            Remove
                        </button>

                    </div>

                </div>
            `;

        }).join("");

    }

    let total = cart.reduce(function(sum, item) {

        return sum + item.price * item.quantity;

    }, 0);

    document.getElementById("cart-total").innerHTML =
        "Total: Rs. " + total;

}



function changeQuantity(id, amount) {

    let item = cart.find(function(product) {
        return product.id === id;
    });

    if (item && item.quantity + amount >= 1) {

        item.quantity += amount;

    }

    saveCart();

}


// Remove item from cart

function removeItem(id) {

    cart = cart.filter(function(item) {

        return item.id !== id;

    });

    saveCart();

}



async function validateCheckout(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let phonePattern = /^03[0-9]{9}$/;

    let valid = true;

    document.getElementById("name-error").innerHTML = "";
    document.getElementById("email-error").innerHTML = "";
    document.getElementById("phone-error").innerHTML = "";
    document.getElementById("address-error").innerHTML = "";
    document.getElementById("order-message").innerHTML = "";

    if (name === "") {

        document.getElementById("name-error").innerHTML =
            "Please enter your name.";

        valid = false;

    }

    if (!emailPattern.test(email)) {

        document.getElementById("email-error").innerHTML =
            "Please enter a valid email.";

        valid = false;

    }

    if (!phonePattern.test(phone)) {

        document.getElementById("phone-error").innerHTML =
            "Enter a valid phone number, e.g. 03001234567.";

        valid = false;

    }

    if (address === "") {

        document.getElementById("address-error").innerHTML =
            "Please enter your address.";

        valid = false;

    }

    if (cart.length === 0) {

        document.getElementById("order-message").innerHTML =
            "Your cart is empty.";

        valid = false;

    }

    if (valid) {

    try {

        let response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                phone: phone,
                address: address,
                items: cart
            })
        });

        let data = await response.json();

        document.getElementById("order-message").innerHTML =
            data.message;

        if (response.status === 401) {

            alert("Please login first!");
            window.location.href = "login.html";

        }

        if (response.ok) {

            cart = [];
            saveCart();

            document.getElementById("checkout-form").reset();

        }

    } catch (error) {

        document.getElementById("order-message").innerHTML =
            "Unable to place order";

    }

}

}




updateCartCount();
displayCart();

async function logout() {

    try {

        let response = await fetch("/api/auth/logout", {
            method: "POST"
        });

        if (response.ok) {

            alert("Logged out successfully!");
            window.location.href = "login.html";

        } else {
            alert("Logout failed");
        }

    } catch (error) {

        alert("Logout failed");

    }

}
async function checkLogin() {

    let button = document.getElementById("logout-button");

    if (button) {

        let response = await fetch("/api/auth/status");
        let data = await response.json();

        if (data.loggedIn) {
            button.style.display = "inline-block";
        } else {
            button.style.display = "none";
        }

    }

}

checkLogin();
