
// ========================================
// GLAMOUR TOUCH HAIR STUDIO JAVASCRIPT
// ========================================


// 1. HAIRSTYLE FILTER FUNCTIONALITY

const filterButtons = document.querySelectorAll(".filter-btn");

const hairstyleCards = document.querySelectorAll(".hair-card");

const noStyles = document.getElementById("noStyles");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.category;

        let visibleCount = 0;

        // Check every hairstyle
        hairstyleCards.forEach(function(card) {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.style.display = "block";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        // Show message if no hairstyle exists
        if (noStyles) {
            noStyles.style.display =
                visibleCount === 0 ? "block" : "none";
        }

    });

});


// ========================================
// 2. LOCALSTORAGE FUNCTIONS
// ========================================


// Retrieve saved appointments

function getBookings() {

    try {
        return JSON.parse(
            localStorage.getItem("glamourTouchBookings")
        ) || [];
    } catch (error) {
        console.error("Could not retrieve bookings:", error);
        return [];
    }

}


// Save appointments

function saveBookings(bookings) {

    localStorage.setItem(
        "glamourTouchBookings",
        JSON.stringify(bookings)
    );

}


// ========================================
// 3. APPOINTMENT BOOKING
// ========================================


const bookingForm = document.getElementById("bookingForm");


if (bookingForm) {

    const dateInput = document.getElementById("date");

    // Set today's date as the minimum date

    const today = new Date();

    const localToday =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dateInput.min = localToday;


    bookingForm.addEventListener("submit", function(event) {

        // Prevent default form submission
        event.preventDefault();


        // Collect customer information

        const name = document
            .getElementById("customerName")
            .value.trim();

        const phone = document
            .getElementById("phone")
            .value.trim();

        const service = document
            .getElementById("service")
            .value;

        const hairstyle = document
            .getElementById("hairstyle")
            .value.trim();

        const date = dateInput.value;

        const time = document
            .getElementById("time")
            .value;

        const message = document
            .getElementById("message")
            .value.trim();


        // Validate phone number

        if (!/^\+?[\d\s()-]{7,20}$/.test(phone)) {

            alert("Please enter a valid phone number.");

            return;

        }


        // Validate date

        if (date < localToday) {

            alert("Please select a valid future date.");

            return;

        }


        // Service prices

        const prices = {

            "Braids": 15000,

            "Cornrows": 8000,

            "Natural Hair": 10000,

            "Wig Installation": 12000,

            "Locs Styling": 15000

        };


        // Create booking object

        const booking = {

            id: Date.now(),

            customerName: name,

            phone: phone,

            service: service,

            hairstyle: hairstyle,

            price: prices[service],

            date: date,

            time: time,

            message: message,

            status: "Pending"

        };


        // Retrieve existing bookings

        const bookings = getBookings();


        // Add new booking

        bookings.push(booking);


        // Save bookings in LocalStorage

        try {

            saveBookings(bookings);

            const bookingMessage =
                document.getElementById("bookingMessage");

            bookingMessage.textContent =
                "Your appointment has been booked successfully!";

            bookingMessage.style.color = "green";


            // Clear form

            bookingForm.reset();


            // Keep past dates disabled

            dateInput.min = localToday;

        } catch (error) {

            alert(
                "Unable to save your booking. Please try again."
            );

            console.error(error);

        }

    });

}
