// Mobile database (same as in compare script)
const mobiles = [
    {
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        image: "img/Iphone 16 pro max.jpg",
        features: "A18 Pro chip, 48MP camera, Titanium design",
        price: "$1,199",
        screen: "6.9 inches, Super Retina XDR",
        charge: "Fast Charging 20W",
        storage: "256GB, 512GB, 1TB",
        priceDetails: "$1199 for 256GB"
    },
    {
        name: "iPhone 15 Pro",
        brand: "Apple",
        image: "img/iphone15 pro.jpg",
        features: "A17 Bionic chip, 48MP camera, ProMotion display",
        price: "$999",
        screen: "6.1 inches, OLED",
        charge: "Fast Charging 18W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$999 for 128GB"
    },
    {
        name: "iPhone SE (2023)",
        brand: "Apple",
        image: "img/se.jpg",
        features: "A15 Bionic, Touch ID, 4.7-inch display",
        price: "$429",
        screen: "4.7 inches, Retina HD",
        charge: "Fast Charging 20W",
        storage: "64GB, 128GB, 256GB",
        priceDetails: "$429 for 64GB"
    },
    {
        name: "iPhone 14 Pro Max",
        brand: "Apple",
        image: "img/iphone14 pro max.jpeg",
        features: "A16 Bionic chip, 48MP camera, Always-on display",
        price: "$1,099",
        screen: "6.7 inches, Super Retina XDR",
        charge: "Fast Charging 20W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1099 for 128GB"
    },
    {
        name: "iPhone 13 Mini",
        brand: "Apple",
        image: "img/iphone13.jpg",
        features: "A15 Bionic chip, compact design, dual 12MP cameras",
        price: "$699",
        screen: "5.4 inches, OLED",
        charge: "Fast Charging 20W",
        storage: "128GB, 256GB",
        priceDetails: "$699 for 128GB"
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        brand: "Samsung",
        image: "img/nn.jpg",
        features: "One UI 7.0, 200MP camera, 5000mAh battery",
        price: "$1,299",
        screen: "6.8 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 45W",
        storage: "256GB, 512GB, 1TB",
        priceDetails: "$1299 for 256GB"
    },
    {
        name: "Samsung Galaxy Z Fold 5",
        brand: "Samsung",
        image: "img/galaxy z fold 5.jpg",
        features: "Foldable screen, Snapdragon 8 Gen 2, S Pen support",
        price: "$1,799",
        screen: "7.6 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 25W",
        storage: "256GB, 512GB, 1TB",
        priceDetails: "$1799 for 256GB"
    },
    {
        name: "Samsung Galaxy Z Flip 5",
        brand: "Samsung",
        image: "img/flipp5.jpg",
        features: "Compact foldable, Snapdragon 8 Gen 2, 120Hz display",
        price: "$999",
        screen: "6.7 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 25W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$999 for 128GB"
    },
    {
        name: "Samsung Galaxy A54 5G",
        brand: "Samsung",
        image: "img/a54.jpg",
        features: "Exynos 1380, 50MP camera, 120Hz display",
        price: "$499",
        screen: "6.4 inches, Super AMOLED",
        charge: "Fast Charging 25W",
        storage: "128GB, 256GB",
        priceDetails: "$499 for 128GB"
    },
    {
        name: "Samsung Galaxy A34 5G",
        brand: "Samsung",
        image: "img/a34.jpg",
        features: "Super AMOLED, 90Hz, 5000mAh battery",
        price: "$349",
        screen: "6.6 inches, Super AMOLED",
        charge: "Fast Charging 25W",
        storage: "64GB, 128GB, 256GB",
        priceDetails: "$349 for 64GB"
    },
    {
        name: "Google Pixel 9 Pro",
        brand: "Google",
        image: "img/pexil 9pro.jpg",
        features: "Stunning design, Tensor G3 chip, advanced AI",
        price: "$999",
        screen: "6.5 inches, OLED",
        charge: "Fast Charging 30W",
        storage: "128GB, 256GB",
        priceDetails: "$999 for 128GB"
    },
    {
        name: "Google Pixel 8",
        brand: "Google",
        image: "img/pexil 8.jpg",
        features: "Tensor G2 chip, 50MP camera, OLED display",
        price: "$699",
        screen: "6.2 inches, OLED",
        charge: "Fast Charging 30W",
        storage: "128GB, 256GB",
        priceDetails: "$699 for 128GB"
    },
    {
        name: "Google Pixel 7a",
        brand: "Google",
        image: "img/pexil 7a.jpg",
        features: "Affordable flagship, 90Hz OLED, 5G",
        price: "$499",
        screen: "6.1 inches, OLED",
        charge: "Fast Charging 18W",
        storage: "128GB",
        priceDetails: "$499 for 128GB"
    },
    {
        name: "Xiaomi 13 Pro",
        brand: "Xiaomi",
        image: "img/xiaomi 13pro.jpg",
        features: "Snapdragon 8 Gen 2, 50MP Leica camera",
        price: "$1,099",
        screen: "6.73 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1099 for 128GB"
    },
    {
        name: "Xiaomi Redmi Note 13 Pro",
        brand: "Xiaomi",
        image: "img/redmi 13.jpg",
        features: "Snapdragon 8 Gen 1, 200MP camera",
        price: "$499",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$499 for 128GB"
    },
    {
        name: "Xiaomi Mi 11 Ultra",
        brand: "Xiaomi",
        image: "img/xiami 11 ultra.jpg",
        features: "Snapdragon 888, 120Hz AMOLED, 50MP camera",
        price: "$799",
        screen: "6.81 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "256GB, 512GB",
        priceDetails: "$799 for 256GB"
    },
    {
        name: "Xiaomi Poco F4 GT",
        brand: "Xiaomi",
        image: "img/poco f4.jpg",
        features: "Snapdragon 8 Gen 1, 120Hz AMOLED, 4700mAh",
        price: "$599",
        screen: "6.67 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$599 for 128GB"
    },
    {
        name: "Xiaomi Mi Mix 4",
        brand: "Xiaomi",
        image: "img/mi4.jpg",
        features: "Under-display camera, Snapdragon 888+, OLED",
        price: "$999",
        screen: "6.67 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "256GB, 512GB",
        priceDetails: "$999 for 256GB"
    },
    {
        name: "Xiaomi Redmi Note 11 Pro",
        brand: "Xiaomi",
        image: "img/redmi11.jpg",
        features: "108MP camera, 120Hz AMOLED, Snapdragon 695",
        price: "$349",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "64GB, 128GB",
        priceDetails: "$349 for 64GB"
    },
    {
        name: "Xiaomi Poco X5 Pro",
        brand: "Xiaomi",
        image: "img/poco x5 pro.jpg",
        features: "Snapdragon 778G, 120Hz AMOLED, 5000mAh",
        price: "$299",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$299 for 128GB"
    }
];

// Search function
function searchPhone() {
    const searchTerm = document.getElementById('searchBar').value.trim().toLowerCase();
    const searchResults = document.getElementById('searchResults');
    const mainContent = document.getElementById('mainContent');
    
    if (searchTerm === '') {
        alert('Please enter a search term');
        return;
    }

    // Filter mobiles based on search term
    const results = mobiles.filter(mobile => {
        return mobile.name.toLowerCase().includes(searchTerm) || 
               mobile.brand.toLowerCase().includes(searchTerm) ||
               mobile.features.toLowerCase().includes(searchTerm);
    });

    // Clear previous results
    searchResults.innerHTML = '';

    if (results.length > 0) {
        // Hide main content and show search results
        mainContent.style.display = 'none';
        searchResults.style.display = 'block';
        
        // Add heading with result count
        const heading = document.createElement('h2');
        heading.textContent = `Search Results (${results.length} ${results.length === 1 ? 'phone' : 'phones'} found)`;
        heading.style.color = '#39e3e6';
        heading.style.marginBottom = '20px';
        searchResults.appendChild(heading);
        
        // Display each result
        results.forEach(mobile => {
            const mobileCard = document.createElement('div');
            mobileCard.className = 'mobile-card';
            
            mobileCard.innerHTML = `
                <img src="${mobile.image}" alt="${mobile.name}" onerror="this.src='img/placeholder.jpg'">
                <h3>${mobile.name}</h3>
                <p><strong>Brand:</strong> ${mobile.brand}</p>
                <p><strong>Price:</strong> ${mobile.price}</p>
                <div class="specs">
                    <h4>Key Features:</h4>
                    <p>${mobile.features}</p>
                    <p><strong>Screen:</strong> ${mobile.screen}</p>
                    <p><strong>Storage:</strong> ${mobile.storage}</p>
                    <p><strong>Charging:</strong> ${mobile.charge}</p>
                </div>
                <button class="back-btn" onclick="goBack()">Back to Home</button>
            `;
            
            searchResults.appendChild(mobileCard);
        });
    } else {
        // Show no results message
        mainContent.style.display = 'none';
        searchResults.style.display = 'block';
        
        searchResults.innerHTML = `
            <div class="no-results">
                <h3>No Results Found</h3>
                <p>Sorry, no phones match your search: "${searchTerm}"</p>
                <p>Try searching with different keywords or check the spelling.</p>
                <button class="back-btn" onclick="goBack()">Back to Home</button>
            </div>
        `;
    }
}

// Go back to home page
function goBack() {
    document.getElementById('mainContent').style.display = 'block';
    document.getElementById('searchResults').style.display = 'none';
    document.getElementById('searchBar').value = '';
}

// Add search on enter key
document.getElementById('searchBar').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchPhone();
    }
});

// Handle image errors
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'img/placeholder.jpg';
    }
}, true);