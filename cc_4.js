// =====================================
// Step 1: Create Product Array
// =====================================

const products = [
    {
        name: "Laptop",
        category: "electronics",
        price: 1200,
        inventory: 10
    },
    {
        name: "T-Shirt",
        category: "apparel",
        price: 30,
        inventory: 20
    },
    {
        name: "Milk",
        category: "groceries",
        price: 5,
        inventory: 50
    },
    {
        name: "Detergent",
        category: "household",
        price: 15,
        inventory: 25
    },
    {
        name: "Book",
        category: "other",
        price: 20,
        inventory: 15
    }
];

console.log("=== Product Discounts ===");

// =====================================
// Step 2: Apply Category Discounts
// Using for...of and switch
// =====================================

for (const product of products) {

    let discount = 0;

    switch (product.category) {

        case "electronics":
            discount = 0.20; // 20% off
            break;

        case "apparel":
            discount = 0.15; // 15% off
            break;

        case "groceries":
        case "household":
            discount = 0.10; // 10% off
            break;

        default:
            discount = 0; // No discount
    }

    // Calculate discounted price
    product.discountedPrice =
        product.price - (product.price * discount);

    console.log(
        `${product.name}: $${product.discountedPrice.toFixed(2)}`
    );
}

// =====================================
// Step 3: Customer Type Discount
// Using if...else if
// =====================================

let customerType = "student";

let extraDiscount = 0;

if (customerType === "student") {

    extraDiscount = 0.05;

} else if (customerType === "senior") {

    extraDiscount = 0.07;

} else {

    extraDiscount = 0;
}

console.log("\n=== Customer Checkout ===");

// =====================================
// Step 4: Simulate Checkout
// Using for loop for 3 customers
// =====================================

for (let customer = 1; customer <= 3; customer++) {

    let cartTotal = 0;

    for (const product of products) {

        if (product.inventory > 0) {

            cartTotal += product.discountedPrice;

            // Reduce inventory after purchase
            product.inventory--;
        }
    }

    // Apply customer discount
    cartTotal =
        cartTotal - (cartTotal * extraDiscount);

    console.log(
        `Customer ${customer} Total: $${cartTotal.toFixed(2)}`
    );
}

// =====================================
// Step 5: for...in Loop
// Display one product's key/value pairs
// =====================================

console.log("\n=== Single Product Details ===");

for (const key in products[0]) {

    console.log(`${key}: ${products[0][key]}`);
}

// =====================================
// Step 6: Object.entries() +
// Destructuring
// =====================================

console.log("\n=== Updated Product Information ===");

for (const product of products) {

    console.log("--------------------");

    for (const [key, value] of Object.entries(product)) {

        console.log(`${key}: ${value}`);
    }
}