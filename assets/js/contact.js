const contactForm = document.querySelector(".contact-form");

const successModal = document.getElementById("successModal");
const closeSuccessModal = document.getElementById("closeSuccessModal");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.innerHTML = "Sending...";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                contactForm.reset();

                successModal.classList.add("active");

            } else {

                alert("Sorry, your message could not be sent. Please try again.");

            }

        } catch (error) {

            alert("Something went wrong. Please check your internet connection.");

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;

        }

    });

}


// CLOSE MODAL
closeSuccessModal.addEventListener("click", function () {
    successModal.classList.remove("active");
});


// CLOSE WHEN CLICKING OUTSIDE
successModal.addEventListener("click", function (event) {

    if (event.target === successModal) {
        successModal.classList.remove("active");
    }

});


// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        successModal.classList.remove("active");
    }

});