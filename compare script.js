const mobiles = [
    {
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        image: "iphone16.jpg",
        features: "Snapdragon 8 Elite, 6000mAh battery, IP68 rating.",
        price: "$1,199",
        screen: "6.7 inches, Super Retina XDR",
        charge: "Fast Charging 20W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1199 for 128GB",
        image:"img/Iphone 16 pro max.jpg"
        
    },
    {
        name: "iPhone 15 Pro",
        brand: "Apple",
        image: "iphone15.jpg",
        features: "A17 Bionic chip, 48MP camera, ProMotion display.",
        price: "$999",
        screen: "6.1 inches, OLED",
        charge: "Fast Charging 18W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$999 for 128GB",
        image:"img/iphone15 pro.jpg"
    },
    {
        name: "iPhone SE (2023)",
        brand: "Apple",
        image: "iphonese.jpg",
        features: "A15 Bionic, Touch ID, 4.7-inch display.",
        price: "$429",
        screen: "4.7 inches, Retina HD",
        charge: "Fast Charging 20W",
        storage: "64GB, 128GB, 256GB",
        priceDetails: "$429 for 64GB",
        image:"img/se.jpg"
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        brand: "Samsung",
        image: "galaxy_s24_ultra.jpg",
        features: "One UI 7.0, powerful cameras, 5000mAh battery.",
        price: "$1,299",
        screen: "6.8 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 45W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1299 for 128GB",
        image:"img/nn.jpg"
    },
    {
        name: "Samsung Galaxy Z Fold 5",
        brand: "Samsung",
        image: "galaxy_z_fold_5.jpg",
        features: "Foldable screen, Snapdragon 8 Gen 2, S Pen support.",
        price: "$1,799",
        screen: "7.6 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 25W",
        storage: "256GB, 512GB, 1TB",
        priceDetails: "$1799 for 256GB",
        image:"img/galaxy z fold 5.jpg"
    },
    {
        name: "Samsung Galaxy A54 5G",
        brand: "Samsung",
        image: "galaxy_a54_5g.jpg",
        features: "Exynos 1380, 50MP camera, 120Hz display.",
        price: "$499",
        screen: "6.4 inches, Super AMOLED",
        charge: "Fast Charging 25W",
        storage: "128GB, 256GB",
        priceDetails: "$499 for 128GB",
        image:"img/a54.jpg"
    },
    {
        name: "Google Pixel 9 Pro",
        brand: "Google",
        image: "google_pixel_9_pro.jpg",
        features: "Stunning design, Tensor G3 chip, advanced AI.",
        price: "$999",
        screen: "6.5 inches, OLED",
        charge: "Fast Charging 30W",
        storage: "128GB, 256GB",
        priceDetails: "$999 for 128GB",
        image:"img/pexil 9pro.jpg"
    },
    {
        name: "Google Pixel 8",
        brand: "Google",
        image: "google_pixel_8.jpg",
        features: "Tensor G2 chip, 50MP camera, OLED display.",
        price: "$699",
        screen: "6.2 inches, OLED",
        charge: "Fast Charging 30W",
        storage: "128GB, 256GB",
        priceDetails: "$699 for 128GB",
        image:"img/pexil 8.jpg"
    },
    {
        name: "Google Pixel 7a",
        brand: "Google",
        image: "google_pixel_7a.jpg",
        features: "Affordable flagship, 90Hz OLED, 5G.",
        price: "$499",
        screen: "6.1 inches, OLED",
        charge: "Fast Charging 18W",
        storage: "128GB",
        priceDetails: "$499 for 128GB",
        image:"img/pexil 7a.jpg"
    },
    {
        name: "Xiaomi 13 Pro",
        brand: "Xiaomi",
        image: "xiaomi_13_pro.jpg",
        features: "Snapdragon 8 Gen 2, 50MP Leica camera.",
        price: "$1,099",
        screen: "6.73 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1099 for 128GB",
        image:"img/xiaomi 13pro.jpg"
    },
    {
        name: "Xiaomi Redmi Note 13 Pro",
        brand: "Xiaomi",
        image: "xiaomi_redmi_note_13_pro.jpg",
        features: "Snapdragon 8 Gen 1, 200MP camera.",
        price: "$499",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$499 for 128GB",
        image:"img/redmi 13.jpg"
    },
    {
        name: "Xiaomi Mi 11 Ultra",
        brand: "Xiaomi",
        image: "xiaomi_mi_11_ultra.jpg",
        features: "Snapdragon 888, 120Hz AMOLED, 50MP camera.",
        price: "$799",
        screen: "6.81 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "256GB, 512GB",
        priceDetails: "$799 for 256GB",
        image:"img/xiami 11 ultra.jpg"
    },
    {
        name: "Xiaomi Poco F4 GT",
        brand: "Xiaomi",
        image: "xiaomi_poco_f4_gt.jpg",
        features: "Snapdragon 8 Gen 1, 120Hz AMOLED, 4700mAh.",
        price: "$599",
        screen: "6.67 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$599 for 128GB",
        image:"img/poco f4.jpg"
    },
    {
        name: "Xiaomi Mi Mix 4",
        brand: "Xiaomi",
        image: "xiaomi_mi_mix_4.jpg",
        features: "Under-display camera, Snapdragon 888+, OLED.",
        price: "$999",
        screen: "6.67 inches, AMOLED",
        charge: "120W Fast Charging",
        storage: "256GB, 512GB",
        priceDetails: "$999 for 256GB",
        image:"img/mi4.jpg"
    },
    {
        name: "Xiaomi Redmi Note 11 Pro",
        brand: "Xiaomi",
        image: "xiaomi_redmi_note_11_pro.jpg",
        features: "108MP camera, 120Hz AMOLED, Snapdragon 695.",
        price: "$349",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "64GB, 128GB",
        priceDetails: "$349 for 64GB",
        image:"img/redmi11.jpg"
    },
    {
        name: "Xiaomi Poco X5 Pro",
        brand: "Xiaomi",
        image: "xiaomi_poco_x5_pro.jpg",
        features: "Snapdragon 778G, 120Hz AMOLED, 5000mAh.",
        price: "$299",
        screen: "6.67 inches, AMOLED",
        charge: "67W Fast Charging",
        storage: "128GB, 256GB",
        priceDetails: "$299 for 128GB",
        image:"img/poco x5 pro.jpg"
    },
    {
        name: "iPhone 14 Pro Max",
        brand: "Apple",
        image: "iphone14.jpg",
        features: "A16 Bionic chip, 48MP camera, Always-on display.",
        price: "$1,099",
        screen: "6.7 inches, Super Retina XDR",
        charge: "Fast Charging 20W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$1099 for 128GB",
        image:"img/iphone14 pro max.jpeg"
    },
    {
        name: "iPhone 13 Mini",
        brand: "Apple",
        image: "iphone13mini.jpg",
        features: "A15 Bionic chip, compact design, dual 12MP cameras.",
        price: "$699",
        screen: "5.4 inches, OLED",
        charge: "Fast Charging 20W",
        storage: "128GB, 256GB",
        priceDetails: "$699 for 128GB",
        image:"img/iphone13.jpg"
    },
    {
        name: "Samsung Galaxy A34 5G",
        brand: "Samsung",
        image: "galaxy_a34_5g.jpg",
        features: "Super AMOLED, 90Hz, 5000mAh battery.",
        price: "$349",
        screen: "6.6 inches, Super AMOLED",
        charge: "Fast Charging 25W",
        storage: "64GB, 128GB, 256GB",
        priceDetails: "$349 for 64GB",
        image:"img/a34.jpg"
    },
    {
        name: "Samsung Galaxy Z Flip 5",
        brand: "Samsung",
        image: "galaxy_z_flip_5.jpg",
        features: "Compact foldable, Snapdragon 8 Gen 2, 120Hz display.",
        price: "$999",
        screen: "6.7 inches, Dynamic AMOLED 2X",
        charge: "Fast Charging 25W",
        storage: "128GB, 256GB, 512GB",
        priceDetails: "$999 for 128GB",
        image:"img/flipp5.jpg"
    }
];

// Populate dropdowns
function populateDropdowns() {
    const phone1Dropdown = document.getElementById("phone1");
    const phone2Dropdown = document.getElementById("phone2");

    mobiles.forEach((mobile, index) => {
        const option1 = document.createElement("option");
        option1.value = index;
        option1.textContent = mobile.name;

        const option2 = document.createElement("option");
        option2.value = index;
        option2.textContent = mobile.name;

        phone1Dropdown.appendChild(option1);
        phone2Dropdown.appendChild(option2);
    });
}

// Compare phones
function comparePhones() {
    const phone1Index = document.getElementById("phone1").value;
    const phone2Index = document.getElementById("phone2").value;

    if (phone1Index === "" || phone2Index === "") {
        alert("Please select two phones to compare.");
        return;
    }

    const phone1 = mobiles[phone1Index];
    const phone2 = mobiles[phone2Index];

    document.getElementById("name1").textContent = phone1.name;
    document.getElementById("name2").textContent = phone2.name;

    document.getElementById("brand1").textContent = phone1.brand;
    document.getElementById("brand2").textContent = phone2.brand;

    document.getElementById("price1").textContent = phone1.price;
    document.getElementById("price2").textContent = phone2.price;

    document.getElementById("screen1").textContent = phone1.screen;
    document.getElementById("screen2").textContent = phone2.screen;

    document.getElementById("charge1").textContent = phone1.charge;
    document.getElementById("charge2").textContent = phone2.charge;

    document.getElementById("storage1").textContent = phone1.storage;
    document.getElementById("storage2").textContent = phone2.storage;

    document.getElementById("comparison-table").style.display = "table";
}

// Initialize dropdowns on page load
document.addEventListener("DOMContentLoaded", populateDropdowns);
