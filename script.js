// ===============================
// INDEX PAGE - Welcome Alert
// ===============================
if (document.title.includes("Home")) {
    window.addEventListener("load", function () {
        console.log("Welcome to our Restaurant!");
    });
}


// ===============================
// MENU PAGE - Add to Cart System
// ===============================
function addToCart(itemName) {
    alert(itemName + " added to cart! 🛒");
}


// ===============================
// BOOKING PAGE - Form Validation + Store Data
// ===============================
const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = bookingForm.querySelector("input[type='text']").value;
        const email = bookingForm.querySelector("input[type='email']").value;
        const guests = bookingForm.querySelector("input[type='number']").value;
        const date = bookingForm.querySelector("input[type='date']").value;

        if (guests <= 0) {
            alert("Number of guests must be at least 1");
            return;
        }

        // Store booking details in localStorage
        localStorage.setItem("bookingName", name);
        localStorage.setItem("bookingEmail", email);
        localStorage.setItem("bookingGuests", guests);
        localStorage.setItem("bookingDate", date);

        // Redirect to Thank You page
        window.location.href = "thankyou.html";
    });
}


// ===============================
// THANK YOU PAGE - Show Booking Info
// ===============================
if (document.title.includes("Booking Confirmed")) {

    const container = document.querySelector(".thankyou-container");

    const name = localStorage.getItem("bookingName");
    const guests = localStorage.getItem("bookingGuests");
    const date = localStorage.getItem("bookingDate");

    if (name) {
        const info = document.createElement("p");
        info.innerHTML = 
            "Reservation for <b>" + name + "</b><br>" +
            "Guests: <b>" + guests + "</b><br>" +
            "Date: <b>" + date + "</b>";

        container.appendChild(info);
    }

    // Auto clear storage after showing
    localStorage.clear();
}