
/* ==========================================
   LOCALBIZ CONNECT
   BUSINESS PROFILES AND PRODUCT SHOWCASE
========================================== */


/* ==========================================
   1. BUSINESS INFORMATION
========================================== */

// Information is based on the two actual interviews.
// Respondent identities and contact details are not disclosed.
// Product categories are not confirmed inventory.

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


/* ==========================================
   2. ELEMENT REFERENCES
========================================== */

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

let selectedCategory = "All";
let previouslyFocusedElement = null;


/* ==========================================
   3. DISPLAY BUSINESS CARDS
========================================== */

function displayBusinesses(list) {

    if (!businessGrid) return;

    businessGrid.innerHTML = "";

    if (list.length === 0) {
        if (emptyMessage) {
            emptyMessage.hidden = false;
        }
        return;
    }

    if (emptyMessage) {
        emptyMessage.hidden = true;
    }

    list.forEach(business => {

        const card = document.createElement("article");
        card.className = "business-card";

        const image = document.createElement("div");
        image.className = "business-image";
        image.textContent = business.icon;
        image.setAttribute("aria-hidden", "true");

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

        viewButton.addEventListener("click", () => {
            viewBusiness(business.id);
        });

        const contactButton = document.createElement("button");
        contactButton.type = "button";
        contactButton.className = "contact-button";
        contactButton.textContent = "Contact Seller";

        contactButton.addEventListener("click", () => {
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


/* ==========================================
   4. OPEN BUSINESS PROFILE
========================================== */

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

    // PRODUCT SHOWCASE

    if (profileProductList) {

        profileProductList.innerHTML = "";

        business.products.forEach(product => {

            const productItem = document.createElement("div");
            productItem.className = "product-showcase-card";

            if (product.image) {

                const productImageContainer = document.createElement("div");
                productImageContainer.className = "product-showcase-image";

                const productImage = document.createElement("img");
                productImage.src = product.image;
                productImage.alt = product.name;
                productImage.loading = "lazy";

               productImage.addEventListener("error", () => {
               productImage.style.display = "none";

              });

                productImageContainer.appendChild(productImage);

                productItem.appendChild(productImageContainer);

            } else {

                const productIcon = document.createElement("div");
                productIcon.className = "product-showcase-icon";
                productIcon.textContent = product.icon || "📦";
                productIcon.setAttribute("aria-hidden", "true");

                productItem.appendChild(productIcon);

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


/* ==========================================
   5. CLOSE BUSINESS PROFILE
========================================== */

function hideBusinessProfile() {

    if (!profileOverlay) return;

    profileOverlay.classList.remove("show");
    profileOverlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
        previouslyFocusedElement = null;
    }
}


// CLOSE BUTTON

if (closeProfile) {
    closeProfile.addEventListener("click", hideBusinessProfile);
}


// BACK TO BUSINESSES BUTTON

if (backToListings) {
    backToListings.addEventListener("click", hideBusinessProfile);
}


// CLICK OUTSIDE MODAL

if (profileOverlay) {

    profileOverlay.addEventListener("click", event => {

        if (event.target === profileOverlay) {
            hideBusinessProfile();
        }

    });
}


// ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && profileOverlay?.classList.contains("show")) {
        hideBusinessProfile();
    }

});


/* ==========================================
   6. CONTACT SELLER
========================================== */

function contactBusiness(id) {

    const business = businesses.find(item => item.id === id);

    if (!business) {
        return;
    }

    if (business.contact && business.contact.trim() !== "") {
        window.open(business.contact, "_blank", "noopener,noreferrer");
        return;
    }

    showContactNotification();
}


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

            <button class="notification-confirm"
                    type="button">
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

    overlay.addEventListener("click", event => {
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


/* ==========================================
   7. SEARCH BUSINESSES AND PRODUCTS
========================================== */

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


/* ==========================================
   8. CATEGORY FILTER
========================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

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


/* ==========================================
   9. SEARCH EVENTS
========================================== */

// SEARCH BUTTON

if (searchButton) {
    searchButton.addEventListener("click", searchBusinesses);
}


// LIVE SEARCH

if (searchInput) {

    searchInput.addEventListener("input", searchBusinesses);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchBusinesses();
        }

    });

}


/* ==========================================
   10. INITIALIZE WEBSITE
========================================== */

// SET INITIAL CATEGORY STATE

categoryButtons.forEach(button => {

    const isActive = button.classList.contains("active");

    button.setAttribute("aria-pressed", String(isActive));

    if (isActive) {
        selectedCategory = button.dataset.category || "All";
    }

});


// DISPLAY ALL BUSINESSES

displayBusinesses(businesses);


/* ==========================================
   END OF LOCALBIZ CONNECT JAVASCRIPT
========================================== */
