// script.js - Updated: Company Size Removed + Email Optional

// Toggle Friend Details Section (Animated)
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

function handleAssociationToggle() {
    console.log("Association session preference changed");
}

// Form Validation - Updated: Email is optional
function validateForm(formData) {
    const errors = [];
    const phoneRegex = /^[+0-9\s\-]{10,}$/;
    
    // ✅ Email validation removed (now optional)
    
    if (!phoneRegex.test(formData.mobile)) {
        errors.push("Please enter a valid phone number");
    }
    
    // Only validate email IF provided (optional field)
    if (formData.email && formData.email.trim() !== "") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            errors.push("Please enter a valid email address");
        }
    }
    
    if (formData.suggestToFriend === "Yes") {
        if (!formData.friendName.trim()) errors.push("Please enter your friend's name");
        if (!formData.friendPhone.trim()) errors.push("Please enter your friend's contact number");
    }
    return errors;
}

// Form Submission Handler
document.getElementById("registrationForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById("submitBtn");
    const statusMsg = document.getElementById("statusMessage");
    
    if (submitBtn.disabled) return;
    
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;
    statusMsg.className = "status-message";
    statusMsg.textContent = "";
    
    try {
        // ✅ Collect form data (companySize REMOVED)
        const formData = {
            fullName: document.getElementById("fullName").value.trim(),
            companyName: document.getElementById("companyName").value.trim(),
            // companySize: REMOVED ❌
            mobile: document.getElementById("mobile").value.trim(),
            email: document.getElementById("email").value.trim(), // Optional
            city: document.getElementById("city").value.trim(),
            session: document.getElementById("session").value.trim(),
            associationSession: document.querySelector('input[name="associationSession"]:checked')?.value || "No",
            suggestToFriend: document.querySelector('input[name="suggestToFriend"]:checked')?.value || "No",
            friendName: document.getElementById("friendName").value.trim(),
            friendPhone: document.getElementById("friendPhone").value.trim(),
            friendAddress: document.getElementById("friendAddress").value.trim()
        };
        
        const validationErrors = validateForm(formData);
        if (validationErrors.length > 0) {
            throw new Error(validationErrors.join(". "));
        }
        
        // ✅ Your Google Script Web App URL
        const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzPwjK6GmRYFF6nv0uHOS142HFD3hQbKqCp2l8aHPEvVc3AFuV_Rz4Afhp0lDtMHBz3TA/exec';
        
        // Send using FormData for better no-cors compatibility
        const formPayload = new FormData();
        Object.keys(formData).forEach(key => {
            formPayload.append(key, formData[key]);
        });
        
        await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: formPayload
        });
        
        showStatus("✅ Registration successful! Data saved to spreadsheet (IST time).", "success");
        document.getElementById("registrationForm").reset();
        toggleFriendSection();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error("Submission error:", error);
        showStatus("❌ " + (error.message || "Error saving data. Please try again."), "error");
    } finally {
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
    }
});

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

// Initialize on load
document.addEventListener("DOMContentLoaded", function() {
    toggleFriendSection();
    
    // Real-time validation feedback for mobile (email is optional)
    document.getElementById("mobile").addEventListener("blur", function() {
        const regex = /^[+0-9\s\-]{10,}$/;
        this.style.borderColor = (this.value && !regex.test(this.value)) ? "#ef4444" : "";
    });
    
    // Optional email validation feedback (only if user types something)
    document.getElementById("email").addEventListener("blur", function() {
        if (this.value.trim() !== "") {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            this.style.borderColor = !regex.test(this.value) ? "#ef4444" : "#10b981";
        } else {
            this.style.borderColor = ""; // Empty optional field = no error
        }
    });
});