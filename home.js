// PRODUCT LIST MATCHING YOUR HTML LIST
const products = [
 { id: 1, name: "Luxury Mansion 1", price: 15000000 },
 { id: 2, name: "Good Mansion", price: 45000000 },
 { id: 3, name: "WOW Mansion", price: 10000000000 },
 { id: 4, name: "Ultra Mansion", price: 300000000000000 },
 { id: 5, name: "Bag", price: 30 },
 { id: 6, name: "Bag", price: 30 },
 { id: 7, name: "Bag", price: 30 },
 { id: 8, name: "Bag", price: 30 },
 { id: 9, name: "Bag", price: 30 },
 { id: 10, name: "Bag", price: 30 },
 { id: 11, name: "Bag", price: 30 },
 { id: 12, name: "Bag", price: 30 },
 { id: 13, name: "Bag", price: 30 },
 { id: 14, name: "Bag", price: 30 },
 { id: 15, name: "Bag", price: 30 },
 { id: 16, name: "Bag", price: 30 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

// Add to cart buttons
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
    button.addEventListener("click", () => {
        const product = products[home];

        let existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added to cart!`);
    });
});

function updateCartCount() {
    document.getElementById("cart-count").textContent =
        cart.reduce((total, item) => total + item.quantity, 0);
}
