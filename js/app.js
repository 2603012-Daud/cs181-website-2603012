
// ==========================================
// ESTATE360 - CONTACT FORM VALIDATION
// ==========================================

// Find the contact form and its message area
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

// Check whether the contact form exists on this page
if (contactForm && formMessage) {

    // Get all the form fields
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const inquiryInput = document.getElementById("inquiry-type");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    // Make sure all form fields exist
    if (
        nameInput &&
        emailInput &&
        inquiryInput &&
        subjectInput &&
        messageInput
    ) {

        // Listen for form submission
        contactForm.addEventListener("submit", (event) => {

            // Prevent the browser from reloading the page
            event.preventDefault();

            // Clear previous message styling
            formMessage.classList.remove("error", "success");

            // Remove unnecessary spaces
            const name = nameInput.value.trim();
            emailInput.value = emailInput.value.trim();

            const subject = subjectInput.value.trim();
            const message = messageInput.value.trim();

            // Validate the full name
            if (name === "") {

                formMessage.textContent =
                    "Please enter your full name.";

                formMessage.classList.add("error");
                nameInput.focus();
                return;
            }

            // Validate the email address
            if (emailInput.value === "") {

                formMessage.textContent =
                    "Please enter your email address.";

                formMessage.classList.add("error");
                emailInput.focus();
                return;

            } else if (!emailInput.checkValidity()) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                formMessage.classList.add("error");
                emailInput.focus();
                return;
            }

            // Validate the inquiry type
            if (inquiryInput.value === "") {

                formMessage.textContent =
                    "Please select an inquiry type.";

                formMessage.classList.add("error");
                inquiryInput.focus();
                return;
            }

            // Validate the subject
            if (subject === "") {

                formMessage.textContent =
                    "Please enter a subject.";

                formMessage.classList.add("error");
                subjectInput.focus();
                return;
            }

            // Validate the message
            if (message === "") {

                formMessage.textContent =
                    "Please write your message.";

                formMessage.classList.add("error");
                messageInput.focus();
                return;
            }

            // All fields are valid
            formMessage.textContent =
                `Thank you, ${name}! Your form has been validated successfully. No message was sent.`;

            formMessage.classList.add("success");

            // Clear the form after successful validation
            contactForm.reset();

        });

    }

}


// ==========================================
// ESTATE360 - LOAD PROPERTY DATA FROM JSON
// ==========================================

// Find the gallery page elements
const propertyList = document.getElementById("property-list");
const propertyStatus = document.getElementById("property-status");
const propertySearch = document.getElementById("property-search");
const propertyTypeFilter = document.getElementById("property-type-filter");

// Only run this feature on the gallery page
if (
    propertyList &&
    propertyStatus &&
    propertySearch &&
    propertyTypeFilter
) {

    // Store the property information
    let allProperties = [];

    // Display property cards on the page
    function displayProperties(properties) {

        // Remove previously displayed cards
        propertyList.replaceChildren();

        // Check if the search returned no results
        if (properties.length === 0) {

            const noResults = document.createElement("p");

            noResults.className = "no-results";
            noResults.textContent =
                "No properties match your search.";

            propertyList.append(noResults);
            return;
        }

        // Create a card for every property
        properties.forEach((property) => {

            // Main property card
            const card = document.createElement("article");
            card.className = "property-card";

            // Property image
            const image = document.createElement("img");

            image.className = "property-card-image";
            image.src = property.image;
            image.alt = property.imageAlt;
            image.loading = "lazy";

            // Card content container
            const cardBody = document.createElement("div");
            cardBody.className = "property-card-body";

            // Property type
            const type = document.createElement("p");

            type.className = "property-type";
            type.textContent = property.type;

            // Property name
            const name = document.createElement("h3");

            name.className = "property-name";
            name.textContent = property.name;

            // Property location
            const locationText = document.createElement("p");

            locationText.className = "property-location";
            locationText.textContent = property.location;

            // Property features
            const features = document.createElement("ul");

            features.className = "property-features";

            const bedroom = document.createElement("li");

            bedroom.textContent =
                property.bedrooms + " Bedrooms";

            const bathroom = document.createElement("li");

            bathroom.textContent =
                property.bathrooms + " Bathrooms";

            const size = document.createElement("li");

            size.textContent = property.size;

            features.append(bedroom, bathroom, size);

            // Property price
            const price = document.createElement("p");

            price.className = "property-price";

            price.textContent =
                "PKR " + property.price.toLocaleString("en-PK");

            // Put all the information inside the card
            cardBody.append(
                type,
                name,
                locationText,
                features,
                price
            );

            card.append(image, cardBody);

            // Add the completed card to the gallery
            propertyList.append(card);

        });

    }


    // Search and filter the properties
    function filterProperties() {

        // Get the current search text
        const searchText =
            propertySearch.value.trim().toLowerCase();

        // Get the selected property type
        const selectedType = propertyTypeFilter.value;

        // Find properties matching both filters
        const filteredProperties = allProperties.filter((property) => {

            const matchesSearch =
                property.name.toLowerCase().includes(searchText) ||
                property.location.toLowerCase().includes(searchText) ||
                property.type.toLowerCase().includes(searchText);

            const matchesType =
                selectedType === "" ||
                property.type === selectedType;

            return matchesSearch && matchesType;

        });

        // Display the filtered properties
        displayProperties(filteredProperties);

        // Update the result count
        propertyStatus.textContent =
            "Showing " + filteredProperties.length +
            " of " + allProperties.length +
            " sample properties.";

    }


    // Fetch the property information
    async function loadProperties() {

        try {

            const response = await fetch("data/items.json");

            // Check whether the request was successful
            if (!response.ok) {

                throw new Error(
                    "Could not load property data."
                );

            }

            // Convert the response into JavaScript data
            allProperties = await response.json();

            // Check that the JSON contains an array
            if (!Array.isArray(allProperties)) {

                throw new Error(
                    "Property data must be an array."
                );

            }

            // Display properties using the current filters
            filterProperties();
            // Re-align with the URL anchor after property cards load
if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));

    if (target) {
        target.scrollIntoView();
    }
}

        } catch (error) {

            // Show the error in the browser console
            console.error("Property loading error:", error);

            // Display an error message to visitors
            propertyStatus.textContent =
                "Sorry, property listings could not be loaded.";

        }

    }


    // Listen for visitor searches
    propertySearch.addEventListener(
        "input",
        filterProperties
    );

    // Listen for property type changes
    propertyTypeFilter.addEventListener(
        "change",
        filterProperties
    );

    // Start loading the properties
    loadProperties();

}


// ==========================================
// ESTATE360 - MOBILE NAVIGATION
// ==========================================

// Find the mobile menu button and navigation
const menuButton = document.getElementById("menu-toggle");
const siteNavigation = document.getElementById("site-navigation");

// Check whether these elements exist
if (menuButton && siteNavigation) {

    // Listen for menu button clicks
    menuButton.addEventListener("click", () => {

        // Show or hide the navigation links
        const isOpen =
            siteNavigation.classList.toggle("is-open");

        // Update accessibility information
        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        // Change the button text
        menuButton.textContent =
            isOpen ? "Close menu" : "Menu";

    });

}


// ==========================================
// ESTATE360 - DARK MODE
// ==========================================

// Find the dark mode button
const themeButton = document.getElementById("theme-toggle");

// Check whether the button exists
if (themeButton) {

    // Check whether a theme was previously saved
    const savedTheme =
        localStorage.getItem("estate360-theme");

    // Restore the saved dark theme
    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeButton.textContent = "Light mode";

        themeButton.setAttribute(
            "aria-pressed",
            "true"
        );

    }

    // Change the theme when the button is clicked
    themeButton.addEventListener("click", () => {

        // Toggle the dark class on the body
        const isDark =
            document.body.classList.toggle("dark");

        // Save the visitor's theme preference
        localStorage.setItem(
            "estate360-theme",
            isDark ? "dark" : "light"
        );

        // Update button text
        themeButton.textContent =
            isDark ? "Light mode" : "Dark mode";

        // Update accessibility information
        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

    });

}


// ==========================================
// ESTATE360 - CURRENT FOOTER YEAR
// ==========================================

// Find the footer year element
const currentYear = document.getElementById("current-year");

// Update the year automatically
if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
