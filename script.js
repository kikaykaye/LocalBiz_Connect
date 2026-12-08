
/* =====================================================
   LOCALBIZ CONNECT
   COMPLETE BUSINESS DIRECTORY JAVASCRIPT
   WITH PRODUCT IMAGE LIGHTBOX
===================================================== */


/* =====================================================
   1. WEBSITE ASSET PATH
===================================================== */

const SITE_BASE_URL = "https://kikaykaye.github.io/LocalBiz_Connect/";

function getAssetUrl(path) {
    return new URL(path, SITE_BASE_URL).href;
}


/* =====================================================
   2. BUSINESS INFORMATION
===================================================== */

const businesses = [

    {
        id: 1,
        name: "Online Clothing Seller",
        category: "Clothing",

        description:
            "A small online clothing business offering affordable preloved clothing. Products include stylish blouses, dresses, pants, shorts, and other fashionable items. The seller mainly promotes products through Facebook and online buy-and-sell groups.",

        location: "Not provided in the interview",
        contact: "",
        icon: "👗",

        coverImage:
            "assets/products/Burgundy and Cream Boutique Display.png",

        products: [

            {
                name: "Preloved Blouses",
                description: "Affordable and stylish preloved blouses.",
                image: "assets/products/Burgundy Preloved Outfit Flat Lay.png"
            },

            {
                name: "Preloved Dresses",
                description: "Fashionable preloved dresses.",
                image: "assets/products/Chic Preloved Polka-Dot Dress Flat Lay.png"
            },

            {
                name: "Pants",
                description: "Comfortable preloved pants.",
                image: "assets/products/Preloved Camo Sweatpants Flat Lay.png"
            },

            {
                name: "Shorts",
                description: "Casual and comfortable preloved shorts.",
                image: "assets/products/Warm Preloved Fashion Flat Lay.png"
            },

            {
                name: "Other Fashionable Items",
                description: "Other fashion accessories and clothing selections.",
                image: "assets/products/Cozy Neutral Accessories Flat Lay.png"
            }

        ]
    },


    {
        id: 2,
        name: "Neighborhood Sari-Sari Store",
        category: "Retail",

        description:
            "A small sari-sari store serving neighborhood residents by providing convenient access to basic household necessities and everyday products. Its products include canned goods, instant noodles, coffee, sugar, snacks, soft drinks, toiletries, and other daily necessities.",

        location: "Neighborhood location; exact address not provided",
        contact: "",
        icon: "🏪",

        coverImage:
            "assets/products/Warmly Lit Sari-Sari Storefront.png",

        products: [

            {
                name: "Canned Goods",
                description: "Everyday canned food necessities.",
                image: "assets/products/Canned Goods Pantry Display.png"
            },

            {
                name: "Instant Noodles",
                description: "Convenient instant noodle products.",
                image: "assets/products/Instant Noodle Pantry Showcase.png"
            },

            {
                name: "Coffee",
                description: "Coffee products for daily consumption.",
                image: "assets/products/Assorted Instant Coffee Sachets.png"
            },

            {
                name: "Sugar",
                description: "A basic household grocery necessity.",
                image: "assets/products/Assorted Sugar Bags on a Wooden Surface.png"
            },

            {
                name: "Snacks",
                description: "Snacks and everyday treats.",
                image: "assets/products/Vibrant Filipino Snack Pack Display.png"
            },

            {
                name: "Soft Drinks",
                description: "Available beverage selections.",
                image: "assets/products/Assorted Soft Drinks Product Display.png"
            },

            {
                name: "Toiletries",
                description: "Personal care and hygiene necessities.",
                image: "assets/products/Essential Toiletries Product Display.png"
            },

            {
                name: "Other Household Necessities",
                description: "Other everyday household products.",
                image: "assets/products/Household Essentials Product Arrangement.png"
            }

        ]
    }

];


/* =====================================================
   3. ELEMENT REFERENCES
===================================================== */

const businessGrid = document.getElementById("businessGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const emptyMessage = document.getElementById("emptyMessage");

const profileOverlay = document.getElementById("profileOverlay");
const closeProfile = document.getElementById("closeProfile");
const backToListings = document.getElementById("backToListings");

const profileName = document.getElementById("profileName");
const profileCategory = document.getElementById("profileCategory");
const profileDescription = document.getElementById("profileDescription");
const profileLocation = document.getElementById("profileLocation");
const profileContact = document.getElementById("profileContact");
const profileProductList = document.getElementById("profileProductList");
const profileContactButton = document.getElementById("profileContactButton");

const categoryButtons = document.querySelectorAll(".category-button");

// Product image lightbox elements
const productLightbox = document.getElementById("productLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

let selectedCategory = "All";
let previouslyFocusedElement = null;
let previouslyFocusedProduct = null;


/* =====================================================
   4. DISPLAY BUSINESS COVER PHOTOS
===================================================== */

function createBusinessCover(business) {

    const imageContainer = document.createElement("div");
    imageContainer.className = "business-image";

    const coverImage = document.createElement("img");

    coverImage.src = getAssetUrl(business.coverImage);
    coverImage.alt = business.name + " cover photo";
    coverImage.loading = "eager";
    coverImage.decoding = "async";

    coverImage.addEventListener("error", function () {

        console.error(
            "Unable to load business cover:",
            coverImage.src
        );

        imageContainer.classList.add("image-unavailable");
        imageContainer.textContent = "Business photo unavailable";

    });

    imageContainer.appendChild(coverImage);

    return imageContainer;
}


/* =====================================================
   5. DISPLAY BUSINESS CARDS
===================================================== */

function displayBusinesses(list) {

    if (!businessGrid) return;

    businessGrid.innerHTML = "";

    if (emptyMessage) {
        emptyMessage.hidden = list.length !== 0;
    }

    if (list.length === 0) return;

    list.forEach(business => {

        const card = document.createElement("article");
        card.className = "business-card";

        const image = createBusinessCover(business);

        const info = document.createElement("div");
        info.className = "business-info";

        const category = document.createElement("span");
        category.className = "business-category";
        category.textContent = business.category;

        const name = document.createElement("h3");
        name.textContent = business.name;

        const description = document.createElement("p");
        description.textContent = business.description;

        const location = document.createElement("p");
        location.textContent = "📍 " + business.location;

        const actions = document.createElement("div");
        actions.className = "business-actions";

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.className = "view-button";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", function () {
            viewBusiness(business.id);
        });

        const contactButton = document.createElement("button");
        contactButton.type = "button";
        contactButton.className = "contact-button";
        contactButton.textContent = "Contact Seller";

        contactButton.addEventListener("click", function () {
            contactBusiness(business.id);
        });

        actions.append(viewButton, contactButton);

        info.append(
            category,
            name,
            description,
            location,
            actions
        );

        card.append(image, info);

        businessGrid.appendChild(card);

    });

}


/* =====================================================
   6. PRODUCT IMAGE LIGHTBOX
===================================================== */

function openProductLightbox(imageSource, productName) {

    if (!productLightbox || !lightboxImage) return;

    previouslyFocusedProduct = document.activeElement;

    lightboxImage.src = imageSource;
    lightboxImage.alt = productName;

    if (lightboxCaption) {
        lightboxCaption.textContent = productName;
    }

    productLightbox.classList.add("show");
    productLightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    if (lightboxClose) {
        lightboxClose.focus();
    }

}


function closeProductLightbox() {

    if (!productLightbox) return;

    productLightbox.classList.remove("show");
    productLightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    if (lightboxImage) {
        lightboxImage.src = "";
        lightboxImage.alt = "";
    }

    if (previouslyFocusedProduct) {
        previouslyFocusedProduct.focus();
        previouslyFocusedProduct = null;
    }

}


// Close using the X button
if (lightboxClose) {

    lightboxClose.addEventListener("click", function () {
        closeProductLightbox();
    });

}


// Close by clicking outside the image
if (productLightbox) {

    productLightbox.addEventListener("click", function (event) {

        if (event.target === productLightbox) {
            closeProductLightbox();
        }

    });

}


// Close using Escape key
document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        productLightbox?.classList.contains("show")
    ) {
        closeProductLightbox();
        return;
    }

});


/* =====================================================
   7. DISPLAY PRODUCT IMAGES
===================================================== */

function displayProducts(business) {

    if (!profileProductList) return;

    profileProductList.innerHTML = "";

    business.products.forEach(product => {

        const productItem = document.createElement("div");
        productItem.className = "product-showcase-card";

        if (product.image) {

            const imageContainer = document.createElement("div");
            imageContainer.className = "product-showcase-image";

            const productImage = document.createElement("img");

            productImage.src = getAssetUrl(product.image);
            productImage.alt = product.name;
            productImage.loading = "lazy";
            productImage.decoding = "async";

            // Make the image keyboard accessible
            productImage.tabIndex = 0;
            productImage.setAttribute("role", "button");
            productImage.setAttribute(
                "aria-label",
                "Enlarge image of " + product.name
            );

            // Open enlarged image when clicked
            productImage.addEventListener("click", function () {

                openProductLightbox(
                    productImage.src,
                    product.name
                );

            });

            // Open using Enter or Space
            productImage.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    openProductLightbox(
                        productImage.src,
                        product.name
                    );

                }

            });

            productImage.addEventListener("error", function () {

                imageContainer.classList.add("image-unavailable");
                imageContainer.textContent = "Product image unavailable";

            });

            imageContainer.appendChild(productImage);
            productItem.appendChild(imageContainer);

        }

        const productName = document.createElement("h4");
        productName.textContent = product.name;

        const productDescription = document.createElement("p");
        productDescription.textContent = product.description;

        productItem.append(
            productName,
            productDescription
        );

        profileProductList.appendChild(productItem);

    });

}


/* =====================================================
   8. OPEN BUSINESS PROFILE
===================================================== */

function viewBusiness(id) {

    const business = businesses.find(item => item.id === id);

    if (!business || !profileOverlay) return;

    previouslyFocusedElement = document.activeElement;

    if (profileName) {
        profileName.textContent = business.name;
    }

    if (profileCategory) {
        profileCategory.textContent = business.category;
    }

    if (profileDescription) {
        profileDescription.textContent = business.description;
    }

    if (profileLocation) {
        profileLocation.textContent = business.location;
    }

    if (profileContact) {
        profileContact.textContent = business.contact || "Not provided";
    }

    displayProducts(business);

    if (profileContactButton) {
        profileContactButton.dataset.businessId = business.id;
    }

    profileOverlay.classList.add("show");
    profileOverlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (closeProfile) {
        closeProfile.focus();
    }

}


/* =====================================================
   9. CLOSE BUSINESS PROFILE
===================================================== */

function hideBusinessProfile() {

    if (!profileOverlay) return;

    // Close an open product preview first
    if (productLightbox?.classList.contains("show")) {
        closeProductLightbox();
    }

    profileOverlay.classList.remove("show");
    profileOverlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
        previouslyFocusedElement = null;
    }

}


// Close button
if (closeProfile) {

    closeProfile.addEventListener("click", hideBusinessProfile);

}


// Back to businesses button
if (backToListings) {

    backToListings.addEventListener("click", hideBusinessProfile);

}


// Click outside modal
if (profileOverlay) {

    profileOverlay.addEventListener("click", function (event) {

        if (event.target === profileOverlay) {
            hideBusinessProfile();
        }

    });

}


// Escape key for business profile
document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        profileOverlay?.classList.contains("show") &&
        !productLightbox?.classList.contains("show")
    ) {
        hideBusinessProfile();
    }

});


/* =====================================================
   10. CONTACT SELLER
===================================================== */

function contactBusiness(id) {

    const business = businesses.find(item => item.id === id);

    if (!business) return;

    if (business.contact && business.contact.trim() !== "") {

        window.open(
            business.contact,
            "_blank",
            "noopener,noreferrer"
        );

        return;
    }

    showContactNotification();

}


// Contact button inside business profile
if (profileContactButton) {

    profileContactButton.addEventListener("click", function () {

        const businessId = Number(
            profileContactButton.dataset.businessId
        );

        contactBusiness(businessId);

    });

}


/* =====================================================
   11. CONTACT UNAVAILABLE NOTIFICATION
===================================================== */

function showContactNotification() {

    if (document.getElementById("contactNotification")) {
        return;
    }

    const overlay = document.createElement("div");

    overlay.id = "contactNotification";
    overlay.className = "contact-notification-overlay";

    overlay.innerHTML = `

        <div class="contact-notification-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="contactNotificationTitle"
            aria-describedby="contactNotificationMessage">

            <button class="notification-close"
                    type="button"
                    aria-label="Close notification">
                &times;
            </button>

            <div class="notification-icon">
                <span>!</span>
            </div>

            <p class="notification-label">
                LOCALBIZ CONNECT
            </p>

            <h2 id="contactNotificationTitle">
                Seller Contact Unavailable
            </h2>

            <p id="contactNotificationMessage">
                This seller has not provided contact information yet.
                Please check back later for updates.
            </p>

            <button class="notification-confirm" type="button">
                Got it
            </button>

        </div>

    `;

    document.body.appendChild(overlay);

    const closeButton = overlay.querySelector(".notification-close");
    const confirmButton = overlay.querySelector(".notification-confirm");

    function closeNotification() {

        overlay.remove();
        document.removeEventListener("keydown", handleEscape);

    }

    closeButton.addEventListener("click", closeNotification);
    confirmButton.addEventListener("click", closeNotification);

    overlay.addEventListener("click", function (event) {

        if (event.target === overlay) {
            closeNotification();
        }

    });

    function handleEscape(event) {

        if (event.key === "Escape") {
            closeNotification();
        }

    }

    document.addEventListener("keydown", handleEscape);

    confirmButton.focus();

}


/* =====================================================
   12. SEARCH BUSINESSES AND PRODUCTS
===================================================== */

function searchBusinesses() {

    if (!searchInput) return;

    const query = searchInput.value.toLowerCase().trim();

    const filtered = businesses.filter(business => {

        const matchesBusiness =
            business.name.toLowerCase().includes(query) ||
            business.description.toLowerCase().includes(query) ||
            business.category.toLowerCase().includes(query);

        const matchesProduct = business.products.some(product =>

            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)

        );

        let matchesCategory = false;

        if (selectedCategory === "All") {

            matchesCategory = true;

        } else if (selectedCategory === "Clothing") {

            matchesCategory = business.category === "Clothing";

        } else if (selectedCategory === "General Retail") {

            matchesCategory = business.category === "Retail";

        } else if (selectedCategory === "Food & Snacks") {

            const foodProducts = [
                "Canned Goods",
                "Instant Noodles",
                "Coffee",
                "Snacks",
                "Soft Drinks"
            ];

            matchesCategory = business.products.some(product =>
                foodProducts.includes(product.name)
            );

        } else {

            matchesCategory = business.category === selectedCategory;

        }

        return (matchesBusiness || matchesProduct) && matchesCategory;

    });

    displayBusinesses(filtered);

}


/* =====================================================
   13. CATEGORY FILTER
===================================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(item => {

            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        selectedCategory = button.dataset.category || "All";

        searchBusinesses();

    });

});


/* =====================================================
   14. SEARCH EVENTS
===================================================== */

// Search button
if (searchButton) {

    searchButton.addEventListener("click", searchBusinesses);

}


// Live search
if (searchInput) {

    searchInput.addEventListener("input", searchBusinesses);

    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchBusinesses();
        }

    });

}


/* =====================================================
   15. INITIALIZE WEBSITE
===================================================== */

// Set initial category state
categoryButtons.forEach(button => {

    const isActive = button.classList.contains("active");

    button.setAttribute("aria-pressed", String(isActive));

    if (isActive) {
        selectedCategory = button.dataset.category || "All";
    }

});


// Display all businesses when the website loads
displayBusinesses(businesses);


/* =====================================================
   END OF LOCALBIZ CONNECT JAVASCRIPT
===================================================== */
