
// 1. JSON File Path

const apiURL = "./data.json";


// 2. Select HTML Elements

const productContainer = document.getElementById("product-container");
const productCount = document.getElementById("product-count");


// 3. Fetch Products

async function fetchProducts() {

    try {

        // Fetch local JSON file
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to load products: " + response.status);
        }

        // Convert JSON into JavaScript object
        const data = await response.json();

        // Access products array
        const products = Array.isArray(data)
            ? data
            : data.products;

        if (!Array.isArray(products)) {
            throw new Error("Products array not found!");
        }

        // Print complete array
        console.log("Complete Products Array:", products);

        // Display total products
        productCount.textContent = `Total Products: ${products.length}`;

        // Display product cards
        displayProducts(products);

    }

    catch (error) {

        console.error("Error:", error);

        productCount.textContent = "Products unavailable";

        productContainer.innerHTML = `
            <p class="error-message">
                ${error.message}
            </p>
        `;

    }

}


// 4. Display Products

function displayProducts(products) {

    productContainer.innerHTML = "";

    // Iterate through products array
    products.forEach((product) => {

        // Access object properties
        const title = product.title ?? "No Title";

        const description = product.description ?? "No Description";

        const price = Number(product.price) || 0;

        const discount = Number(product.discountPercentage) || 0;

        const category = product.category ?? "Uncategorized";

        const stock = product.stock ?? "N/A";

        const image = product.thumbnail ??
                      product.images?.[0] ??
                      "https://placehold.co/300x200?text=No+Image";


        // Calculate discounted price
        const discountedPrice = price - (price * discount / 100);


        // Access rating
        const rating = typeof product.rating === "object"
            ? product.rating?.rate ?? "N/A"
            : product.rating ?? "N/A";

        const ratingCount = typeof product.rating === "object"
            ? product.rating?.count ?? "N/A"
            : product.ratingCount ?? product.reviews?.length ?? "N/A";


        // Generate product card using template literals
        const productCard = `

            <div class="product-card">

                <img
                    src="${image}"
                    alt="${title}"
                    class="product-image"
                    onerror="this.src='https://placehold.co/300x200?text=No+Image'"
                >

                <div class="product-details">

                    <span class="product-category">
                        ${category}
                    </span>

                    <h3 class="product-title">
                        ${title}
                    </h3>

                    <p class="product-description">
                        ${description}
                    </p>

                    <p class="product-price">
                        ₹${discountedPrice.toFixed(2)}
                    </p>

                    <p>
                        Original Price:
                        <del>₹${price.toFixed(2)}</del>
                    </p>

                    <p class="discount">
                        ${discount}% OFF
                    </p>

                    <div class="product-info">

                        <span>
                            ⭐ ${rating} (${ratingCount})
                        </span>

                        <span>
                            Stock: ${stock}
                        </span>

                    </div>

                </div>

            </div>

        `;


        // Insert card into HTML
        productContainer.innerHTML += productCard;

    });

}


// 5. Execute Function

fetchProducts();
