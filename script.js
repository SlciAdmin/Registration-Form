/**
 * Professional Registration Form - Script
 * Handles form validation, submission, and UI interactions
 */

// Toggle Friend Details Section with smooth animation
function toggleFriendSection() {
    const radios = document.getElementsByName("suggestToFriend");
    const friendSection = document.getElementById("friendDetailsSection");
    let selectedValue = "No";

    for (const radio of radios) {
        if (radio.checked) {
            selectedValue = radio.value;
            break;
        }
    }

    if (selectedValue === "Yes") {
        friendSection.classList.add("active");
        setTimeout(() => {
            friendSection.style.opacity = "1";
            friendSection.style.pointerEvents = "auto";
        }, 50);
    } else {
        friendSection.classList.remove("active");
        friendSection.style.opacity = "0";
        friendSection.style.pointerEvents = "none";
        document.getElementById("friendName").value = "";
        document.getElementById("friendPhone").value = "";
        document.getElementById("friendAddress").value = "";
    }
}

// Handle association toggle
function handleAssociationToggle() {
    console.log("Association session preference changed");
}

// Form Validation Function
function validateForm(formData) {
    const errors = [];
    const phoneRegex = /^[+0-9\s\-]{10,}$/;

    if (!formData.fullName.trim()) {
        errors.push("Please enter your full name");
    }
    if (!formData.companyName.trim()) {
        errors.push("Please enter your company name");
    }
    if (!formData.mobile.trim() || !phoneRegex.test(formData.mobile)) {
        errors.push("Please enter a valid phone number (min 10 digits)");
    }
    if (!formData.city.trim()) {
        errors.push("Please enter your city");
    }

    if (formData.email && formData.email.trim() !== "") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            errors.push("Please enter a valid email address");
        }
    }

    if (formData.suggestToFriend === "Yes") {
        if (!formData.friendName.trim()) {
            errors.push("Please enter your friend's name");
        }
        if (!formData.friendPhone.trim()) {
            errors.push("Please enter your friend's contact number");
        }
    }

    return errors;
}

// Show success card and hide form
function showSuccessCard() {
    const formContainer = document.getElementById("formContainer");
    const successCard = document.getElementById("successCard");

    // Hide form with animation
    formContainer.style.opacity = "0";
    formContainer.style.transform = "scale(0.95)";
    formContainer.style.pointerEvents = "none";

    setTimeout(() => {
        formContainer.hidden = true;
        successCard.hidden = false;

        // Trigger card animation
        setTimeout(() => {
            successCard.classList.add("show");
        }, 50);
    }, 300);
}

// Reset to form view
function resetToForm() {
    const formContainer = document.getElementById("formContainer");
    const successCard = document.getElementById("successCard");
    const form = document.getElementById("registrationForm");

    // Hide success card
    successCard.classList.remove("show");
    setTimeout(() => {
        successCard.hidden = true;
        formContainer.hidden = false;

        // Show form with animation
        setTimeout(() => {
            formContainer.style.opacity = "1";
            formContainer.style.transform = "scale(1)";
            formContainer.style.pointerEvents = "auto";
        }, 50);
    }, 300);

    // Reset form
    form.reset();
    toggleFriendSection();
    document.getElementById("statusMessage").className = "status-message";
    document.getElementById("statusMessage").textContent = "";
}

// Form Submission Handler
document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const statusMsg = document.getElementById("statusMessage");

    if (submitBtn.disabled) return;

    submitBtn.classList.add("loading");
    submitBtn.disabled = true;
    statusMsg.className = "status-message";
    statusMsg.textContent = "";

    try {
        const formData = {
            fullName: document.getElementById("fullName").value.trim(),
            companyName: document.getElementById("companyName").value.trim(),
            mobile: document.getElementById("mobile").value.trim(),
            email: document.getElementById("email").value.trim(),
            city: document.getElementById("city").value.trim(),
            session: document.getElementById("session").value.trim(),
            associationSession:
                document.querySelector('input[name="associationSession"]:checked')?.value || "No",
            suggestToFriend:
                document.querySelector('input[name="suggestToFriend"]:checked')?.value || "No",
            friendName: document.getElementById("friendName").value.trim(),
            friendPhone: document.getElementById("friendPhone").value.trim(),
            friendAddress: document.getElementById("friendAddress").value.trim(),
            timestamp: new Date().toISOString(),
        };

        const validationErrors = validateForm(formData);
        if (validationErrors.length > 0) {
            throw new Error(validationErrors.join(". "));
        }

        const SCRIPT_URL =
            "https://script.google.com/macros/s/AKfycbyrxWeUjjV-2Gplrwy4IIK2vRREeO-nYWQZRquzI1gbBsUtSs-dnuSzXVGFoePJ9i7wpA/exec";

        const formPayload = new FormData();
        Object.keys(formData).forEach((key) => {
            formPayload.append(key, formData[key]);
        });

        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: formPayload,
        });

        // ✅ Show professional success card instead of inline message
        showSuccessCard();

    } catch (error) {
        console.error("Submission error:", error);
        showStatus(
            "❌ " + (error.message || "Error saving data. Please try again."),
            "error"
        );
    } finally {
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
    }
});

// Inline status message (for validation errors only)
function showStatus(message, type) {
    const statusMsg = document.getElementById("statusMessage");
    statusMsg.textContent = message;
    statusMsg.className = `status-message ${type} show`;

    if (type === "success") {
        setTimeout(() => {
            statusMsg.classList.remove("show");
        }, 5000);
    }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
    toggleFriendSection();

    // Real-time validation: Mobile
    document.getElementById("mobile").addEventListener("blur", function () {
        const regex = /^[+0-9\s\-]{10,}$/;
        if (this.value && !regex.test(this.value)) {
            this.style.borderColor = "#ef4444";
            this.setCustomValidity("Please enter a valid phone number");
        } else {
            this.style.borderColor = "";
            this.setCustomValidity("");
        }
    });

    // Real-time validation: Email (optional)
    document.getElementById("email").addEventListener("blur", function () {
        if (this.value.trim() !== "") {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regex.test(this.value)) {
                this.style.borderColor = "#ef4444";
                this.setCustomValidity("Please enter a valid email address");
            } else {
                this.style.borderColor = "#10b981";
                this.setCustomValidity("");
            }
        } else {
            this.style.borderColor = "";
            this.setCustomValidity("");
        }
    });

    // Clear validation styles on input
    document.querySelectorAll("input, textarea").forEach((field) => {
        field.addEventListener("input", function () {
            if (this.style.borderColor === "#ef4444") {
                this.style.borderColor = "";
            }
        });
    });

    // ✅ Success Card Button Handlers
    document.getElementById("newRegistrationBtn")?.addEventListener("click", resetToForm);
    document.getElementById("closeBtn")?.addEventListener("click", function () {
        // Optional: redirect or close tab
        if (window.opener) {
            window.close();
        } else {
            resetToForm();
        }
    });
});