/* =====================================
   ENWAN COFFEE
   UMLUJ MENU
===================================== */


const products = [


    // =================================
    // GATHERING | المجموعات
    // =================================

    {
        category: "gathering",
        name: "قهوة الجمعات 4 أكواب",
        englishName: "Hot Gathering Coffee Small",
        size: "4 Cups",
        calories: "0 kcal / 100g",
        options: [
            { name: "بن إثيوبي", price: 25 },
            { name: "بن برازيلي", price: 32 }
        ],
        image: "المجموعات/قهوة الجمعات 4 اكواب.jpeg"
    },

    {
        category: "gathering",
        name: "قهوة الجمعات 6 أكواب",
        englishName: "Hot Gathering Coffee Large",
        size: "6 Cups",
        calories: "0 kcal / 100g",
        options: [
            { name: "بن إثيوبي", price: 35 },
            { name: "بن برازيلي", price: 42 }
        ],
        image: "المجموعات/قهوة الجمعات 6 اكواب.jpeg"
    },

    {
        category: "gathering",
        name: "سولتد كراميل 28 قطعة",
        englishName: "Salted Caramel",
        size: "28 Pcs",
        calories: "450 kcal / 100g",
        price: 95,
        image: "المجموعات/سولتد كراميل 28 قطعة.jpeg"
    },

    {
        category: "gathering",
        name: "بيكان بايتس 28 قطعة",
        englishName: "Pecan Bites",
        size: "28 Pcs",
        calories: "400 kcal / 100g",
        price: 95,
        image: "المجموعات/بيكان بايتس 28 قطعة.jpeg"
    },

    {
        category: "gathering",
        name: "مكس البيكان بايتس والسولتد كراميل 28 قطعة",
        englishName: "Mixed Gathering Box 28 Pcs",
        size: "28 Pcs",
        calories: "غير محدد",
        price: 95,
        image: "المجموعات/مكس البيكان بايتس والسولتد كراميل 28 قطعة.jpeg"
    },

    {
        category: "gathering",
        name: "سولتد كراميل 14 قطعة",
        englishName: "Salted Caramel",
        size: "14 Pcs",
        calories: "450 kcal / 100g",
        price: 47,
        image: "المجموعات/سولتد كراميل 14 قطعة.jpeg"
    },

    {
        category: "gathering",
        name: "بيكان بايتس 14 قطعة",
        englishName: "Pecan Bites",
        size: "14 Pcs",
        calories: "400 kcal / 100g",
        price: 47,
        image: "المجموعات/بيكان بايتس 14 قطعة.jpeg"
    },

    {
        category: "gathering",
        name: "مكس البيكان بايتس والسولتد كراميل 14 قطعة",
        englishName: "Mixed Gathering Box 14 Pcs",
        size: "14 Pcs",
        calories: "غير محدد",
        price: 47,
        image: "المجموعات/مكس البيكان بايتس والسولتد كراميل 14 قطعة.jpeg"
    },


    // =================================
    // HOT DRINKS | المشروبات الساخنة
    // =================================

    {
        category: "hot",
        name: "قهوة اليوم (بلاك)",
        englishName: "Coffee of The Day (Black)",
        calories: "2 kcal / 100g",
        options: [
            { name: "برازيلي", prices: [5, 9, 11, 14] },
            { name: "إثيوبي", prices: [8, 12, 14, 16] }
        ],
        image: "المشروبات الساخنة/قهوة اليوم بلاك.png"
    },

    {
        category: "hot",
        name: "في 60",
        englishName: "V60",
        calories: "0 kcal / 100g",
        price: 14,
        image: "المشروبات الساخنة/في 60.png"
    },

    {
        category: "hot",
        name: "كيمكس",
        englishName: "Chemex",
        calories: "0 kcal / 100g",
        price: 16,
        image: "المشروبات الساخنة/كيمكس.png"
    },

    {
        category: "hot",
        name: "أمريكانو",
        englishName: "Americano",
        calories: "1 kcal / 100g",
        prices: [7, 10],
        image: "المشروبات الساخنة/امريكانو.png"
    },

    {
        category: "hot",
        name: "إسبريسو",
        englishName: "Espresso",
        calories: "9 kcal / 100g",
        price: 8,
        image: "المشروبات الساخنة/اسبرسو.png"
    },

    {
        category: "hot",
        name: "وايت موكا",
        englishName: "White Mocha",
        calories: "95 kcal / 100g",
        prices: [13, 16],
        image: "المشروبات الساخنة/وايت موكا.png"
    },

    {
        category: "hot",
        name: "كورتادو",
        englishName: "Cortado",
        calories: "56 kcal / 100g",
        price: 9,
        image: "المشروبات الساخنة/كورتادو.png"
    },

    {
        category: "hot",
        name: "لاتيه",
        englishName: "Latte",
        calories: "58 kcal / 100g",
        prices: [10, 13],
        image: "المشروبات الساخنة/لاتيه.png"
    },

    {
        category: "hot",
        name: "كابتشينو",
        englishName: "Cappuccino",
        calories: "58 kcal / 100g",
        prices: [10, 13],
        image: "المشروبات الساخنة/كابتشينو.png"
    },

    {
        category: "hot",
        name: "بستاشيو",
        englishName: "Pistachio",
        calories: "125 kcal / 100g",
        prices: [15, 20],
        image: "المشروبات الساخنة/بستاشيو.png"
    },

    {
        category: "hot",
        name: "فلات وايت",
        englishName: "Flat White",
        calories: "56 kcal / 100g",
        price: 13,
        image: "المشروبات الساخنة/فلات وايت.png"
    },

    {
        category: "hot",
        name: "سبانش لاتيه",
        englishName: "Spanish Latte",
        calories: "81 kcal / 100g",
        prices: [11, 13],
        image: "المشروبات الساخنة/شبانش لاتيه.png"
    },

    {
        category: "hot",
        name: "شاي أسود",
        englishName: "Black Tea",
        calories: "غير محدد",
        prices: [5, 7],
        image: "المشروبات الساخنة/شاي اسود.png"
    },

    {
        category: "hot",
        name: "هوت تشوكليت",
        englishName: "Hot Chocolate",
        calories: "113 kcal / 100g",
        prices: [9, 12],
        image: "المشروبات الساخنة/هوت تشوكليت.png"
    },

    {
        category: "hot",
        name: "إسبريسو هوت تشوكليت",
        englishName: "Espresso Hot Chocolate",
        calories: "113 kcal / 100g",
        prices: [11, 14],
        image: "المشروبات الساخنة/هوت تشوكليت اسبرسو.png"
    },


    // =================================
    // COLD DRINKS | المشروبات الباردة
    // =================================

    {
        category: "cold",
        name: "إسبريسو ألفريدو",
        englishName: "Espresso Alfredo",
        calories: "1 kcal / 100g",
        prices: [9, 11],
        image: "المشروبات الباردة/اسبرسو الفريدو.png"
    },

    {
        category: "cold",
        name: "آيس قهوة اليوم (بلاك)",
        englishName: "Ice Coffee of The Day (Black)",
        calories: "2 kcal / 100g",
        options: [
            { name: "برازيلي", prices: [5, 9, 11, 14] },
            { name: "إثيوبي", prices: [8, 12, 14, 16] }
        ],
        image: "المشروبات الباردة/ايس قهوة اليوم بلاك.png"
    },

    {
        category: "cold",
        name: "في 60",
        englishName: "V60",
        calories: "2 kcal / 100g",
        price: 16,
        image: "المشروبات الباردة/في 60.png"
    },

    {
        category: "cold",
        name: "سبانش لاتيه",
        englishName: "Spanish Latte",
        calories: "71 kcal / 100g",
        prices: [13, 17],
        image: "المشروبات الباردة/سبانش لاتيه.png"
    },

    {
        category: "cold",
        name: "بستاشيو",
        englishName: "Pistachio",
        calories: "142 kcal / 100g",
        prices: [19, 26],
        image: "المشروبات الباردة/بستاشيو.png"
    },

    {
        category: "cold",
        name: "وايت موكا",
        englishName: "White Mocha",
        calories: "92 kcal / 100g",
        prices: [15, 20],
        image: "المشروبات الباردة/وايت موكا.png"
    },

    {
        category: "cold",
        name: "آيس لاتيه",
        englishName: "Ice Latte",
        calories: "42 kcal / 100g",
        prices: [11, 16],
        image: "المشروبات الباردة/ايس لاتيه.png"
    },

    {
        category: "cold",
        name: "كولد برو",
        englishName: "Cold Brew",
        calories: "0 kcal / 100g",
        price: 20,
        image: "المشروبات الباردة/كولد برو.png"
    },

    {
        category: "cold",
        name: "آيس كورتادو",
        englishName: "Ice Cortado",
        calories: "47 kcal / 100g",
        price: 9,
        image: "المشروبات الباردة/ايس كورتادو.png"
    },

    {
        category: "cold",
        name: "آيس سبانش كورتادو",
        englishName: "Ice Spanish Cortado",
        calories: "81 kcal / 100g",
        price: 10,
        image: "المشروبات الباردة/ايس سبانش كورتادو.png"
    },

    {
        category: "cold",
        name: "آيس وايت موكا كورتادو",
        englishName: "Ice White Mocha Cortado",
        calories: "104 kcal / 100g",
        price: 12,
        image: "المشروبات الباردة/ايس وايت موكا كورتادو.png"
    },

    {
        category: "cold",
        name: "آيس بستاشيو كورتادو",
        englishName: "Ice Pistachio Cortado",
        calories: "152 kcal / 100g",
        price: 15,
        image: "المشروبات الباردة/ايس بستاشيو كورتادو.png"
    },

    {
        category: "cold",
        name: "سلاش كركديه",
        englishName: "Slush Karkade",
        calories: "33 / 100g",
        price: 16,
        image: "المشروبات الباردة/سلاش كركديه.png"
    },

    {
        category: "cold",
        name: "كلاسيك ماتشا",
        englishName: "Classic Matcha",
        calories: "87 / 100g",
        price: 16,
        image: "المشروبات الباردة/كلاسيك ماتشا.png"
    },

    {
        category: "cold",
        name: "كلاودي ماتشا",
        englishName: "Cloudy Matcha",
        calories: "87 / 100g",
        price: 16,
        image: "المشروبات الباردة/كلاودي ماتشا.png"
    },

    {
        category: "cold",
        name: "آيس كركديه",
        englishName: "Ice Karkade",
        calories: "33 kcal / 100g",
        prices: [14, 18, 22],
        image: "المشروبات الباردة/ايس كركديه.png"
    },

    {
        category: "cold",
        name: "مياه فوارة",
        englishName: "Sparkling Water",
        calories: "0 kcal / 100g",
        price: 5,
        image: "المشروبات الباردة/مياه فوارة.png"
    },

    {
        category: "cold",
        name: "ماء",
        englishName: "Water",
        calories: "0 kcal / 100g",
        price: 1,
        image: "المشروبات الباردة/ماء.png"
    },


    // =================================
    // SWEETS | الحلويات
    // =================================

    {
        category: "sweets",
        name: "كرنشي تشوكليت",
        englishName: "Crunchy Chocolate",
        calories: "454 kcal / 100g",
        price: 9,
        image: "الحلويات/كرنشي تشوكليت.png"
    },

    {
        category: "sweets",
        name: "فانيليا كوكيز",
        englishName: "Vanilla Cookies",
        calories: "460 kcal / 100g",
        price: 9,
        image: "الحلويات/فانليا كوكيز.png"
    },

    {
        category: "sweets",
        name: "براوني بايتس",
        englishName: "Brownie Bites",
        calories: "454 kcal / 100g",
        price: 9,
        image: "الحلويات/براوني بايتس.png"
    },

    {
        category: "sweets",
        name: "مولتن كوكيز",
        englishName: "Molten Cookies",
        calories: "466 / 100g",
        price: 14,
        image: "الحلويات/مولتن كوكيز.png"
    },

    {
        category: "sweets",
        name: "براوني سولتد كراميل",
        englishName: "Salted Caramel",
        calories: "554 kcal / 100g",
        price: 12,
        image: "الحلويات/براوني سولتد كراميل.png"
    },

    {
        category: "sweets",
        name: "بيكان بايتس",
        englishName: "Pecan Bites",
        calories: "438 kcal / 100g",
        price: 12,
        image: "الحلويات/بيكان بايتس.png"
    },

    {
        category: "sweets",
        name: "بودينق ميلك تشوكليت",
        englishName: "Milk Chocolate Pudding",
        calories: "340 kcal / 100g",
        price: 10,
        image: "الحلويات/بودينق ميلك تشوكليت.png"
    },

    {
        category: "sweets",
        name: "انجلش كيك ماربل",
        englishName: "English Cake Marble",
        calories: "374 kcal / 100g",
        price: 9,
        image: "الحلويات/انجلش كيك ماربل.png"
    },


    // =================================
    // SANDWICHES | السندويشات
    // =================================

    {
        category: "sandwiches",
        name: "بانيني حلومي بالبيستو",
        englishName: "Halloumi Panini with Pesto",
        calories: "234 kcal / 100g",
        price: 16,
        image: "السندويشات/بانيني حلومي بالبيستو.png"
    },

    {
        category: "sandwiches",
        name: "بانيني دجاج بالسيراتشا",
        englishName: "Chicken Panini with Sriracha",
        calories: "275 kcal / 100g",
        price: 16,
        image: "السندويشات/بانيني دجاج بالسيراتشا.png"
    },

    {
        category: "sandwiches",
        name: "بانيني تونة حارة",
        englishName: "Spicy Tuna Panini",
        calories: "243 kcal / 100g",
        price: 16,
        image: "السندويشات/بانيني تونة حارة.png"
    },

    {
        category: "sandwiches",
        name: "بريتزل ديك رومي بالجبن",
        englishName: "Turkey Pretzel with Cream Cheese",
        calories: "225 kcal / 100g",
        price: 16,
        image: "السندويشات/بريتزل ديك رومي بالجبن.png"
    },

    {
        category: "sandwiches",
        name: "بريتزل جبنة بالنعناع",
        englishName: "Cream Cheese Pretzel with Mint",
        calories: "254 kcal / 100g",
        price: 16,
        image: "السندويشات/بريتزل جبة بالنعناع.png"
    },

    {
        category: "sandwiches",
        name: "بريتزل جبنة بالسبانخ",
        englishName: "Cream Cheese Pretzel with Spinach",
        calories: "257 kcal / 100g",
        price: 16,
        image: "السندويشات/بريتزل جبنة بالسبانخ.png"
    }

];



/* =====================================
   CATEGORY INFORMATION
===================================== */


const categoryInfo = {

    gathering: {

        title: "المجموعات",

        english: "GATHERING"

    },

    hot: {

        title: "المشروبات الساخنة",

        english: "HOT DRINKS"

    },

    cold: {

        title: "المشروبات الباردة",

        english: "COLD DRINKS"

    },

    sweets: {

        title: "الحلويات",

        english: "SWEETS"

    },

    sandwiches: {

        title: "السندويشات",

        english: "SANDWICHES"

    }

};



/* =====================================
   ELEMENTS
===================================== */


const productsContainer = document.getElementById("products");

const categoryButtons = document.querySelectorAll(".category");

const categoryTitle = document.getElementById("category-title");

const categoryEnglish = document.getElementById("category-english");

const productsCount = document.getElementById("products-count");

const oatMilkNotice = document.getElementById("oatMilkNotice");



/* =====================================
   PRICE FORMAT
===================================== */


function formatPrice(price) {

    return `${price} ر.س`;

}


function createPriceHTML(product) {


    if (product.options) {

        return `

            <div class="product-options">

                ${product.options.map(option => {

                    const prices = option.prices

                        ? option.prices.map(formatPrice).join(" / ")

                        : formatPrice(option.price);


                    return `

                        <div class="product-option">

                            <span>${option.name}</span>

                            <span class="option-price">

                                ${prices}

                            </span>

                        </div>

                    `;

                }).join("")}

            </div>

        `;

    }


    if (product.prices) {

        return `

            <div class="product-price">

                ${product.prices.map(formatPrice).join(" / ")}

            </div>

        `;

    }


    if (product.price !== null && product.price !== undefined) {

        return `

            <div class="product-price">

                ${formatPrice(product.price)}

            </div>

        `;

    }


    return "";

}



/* =====================================
   PRODUCT CARD
===================================== */


function createProductCard(product, index) {


    const card = document.createElement("article");

    card.className = "product-card";

    card.style.animationDelay = `${index * 0.035}s`;


    // IMAGE

    const imageContainer = document.createElement("div");

    imageContainer.className = "product-image";


    if (product.image) {

        const image = document.createElement("img");

        image.src = encodeURI(product.image);

        image.alt = `${product.name} - ${product.englishName}`;

        image.loading = "lazy";


        image.onerror = function () {

            imageContainer.innerHTML = `

                <div class="image-placeholder">

                    الصورة غير متوفرة

                </div>

            `;

        };


        imageContainer.appendChild(image);

    }


    // INFORMATION

    const info = document.createElement("div");

    info.className = "product-info";


    const sizeHTML = product.size

        ? `<span class="product-size">${product.size}</span>`

        : "";


    info.innerHTML = `

        <h4 class="product-name">

            ${product.name}

        </h4>


        <p class="english-name">

            ${product.englishName}

        </p>


        ${sizeHTML}


        <p class="product-calories">

            ${product.calories}

        </p>


        ${createPriceHTML(product)}

    `;


    card.appendChild(imageContainer);

    card.appendChild(info);


    return card;

}



/* =====================================
   DISPLAY PRODUCTS
===================================== */


function displayProducts(category) {


    productsContainer.innerHTML = "";


    const filteredProducts = products.filter(product => {

        return product.category === category;

    });


    if (oatMilkNotice) {

        oatMilkNotice.hidden = !(category === "hot" || category === "cold");

    }


    categoryTitle.textContent = categoryInfo[category].title;

    categoryEnglish.textContent = categoryInfo[category].english;


    productsCount.textContent =

        `${filteredProducts.length} PRODUCTS`;


    filteredProducts.forEach((product, index) => {

        const card = createProductCard(product, index);

        productsContainer.appendChild(card);

    });

}



/* =====================================
   CATEGORY BUTTONS
===================================== */


categoryButtons.forEach(button => {


    button.addEventListener("click", function () {


        categoryButtons.forEach(item => {

            item.classList.remove("active");

        });


        this.classList.add("active");


        const selectedCategory = this.dataset.category;


        displayProducts(selectedCategory);


    });

});



/* =====================================
   INITIAL DISPLAY
===================================== */


displayProducts("gathering");



/* =====================================
   CONSOLE
===================================== */


console.log("ENWAN COFFEE MENU");

console.log("Total Products:", products.length);


Object.keys(categoryInfo).forEach(category => {


    const count = products.filter(product => {

        return product.category === category;

    }).length;


    console.log(

        categoryInfo[category].title,

        count

    );

});



/* =====================================
   INTRO SPLASH (BLUR + LOGO)
===================================== */


(function () {

    const heroBg = document.querySelector(".hero-background[data-hero-bg]");

    if (heroBg) {

        const bgUrl = heroBg.getAttribute("data-hero-bg");

        heroBg.style.backgroundImage = `url("${encodeURI(bgUrl)}")`;

    }

    const splash = document.getElementById("introSplash");

    if (!splash) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {

        splash.remove();

        return;

    }

    const hideSplash = () => {

        if (splash.classList.contains("is-hidden")) return;

        splash.classList.add("is-hidden");

        window.setTimeout(() => splash.remove(), 700);

    };

    splash.addEventListener("click", hideSplash);

    window.addEventListener("load", () => {

        window.setTimeout(hideSplash, 1400);

    });

    window.setTimeout(hideSplash, 2600);

})();