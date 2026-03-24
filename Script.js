// ============================================
// CET138 Portfolio - Shishir Pandey
// ============================================

// --- Change Text Demo ---
function changeText() {
    document.getElementById("demoText").textContent = "Text changed by JavaScript!";
}

// --- Counter Demo ---
var count = 0;

function incrementCounter() {
    count++;
    document.getElementById("counterDisplay").textContent = count;
}

function decrementCounter() {
    count--;
    document.getElementById("counterDisplay").textContent = count;
}

function resetCounter() {
    count = 0;
    document.getElementById("counterDisplay").textContent = count;
}

// --- Colour Changer Demo ---
function changeColour(colour) {
    document.getElementById("colourBox").style.backgroundColor = colour;
}

// --- Form Validation ---
var form = document.getElementById("jsForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        var isValid = true;

        // Get all values
        var fullname = document.getElementById("jsFullname").value.trim();
        var email = document.getElementById("jsEmail").value.trim();
        var password = document.getElementById("jsPassword").value;
        var contactMethod = document.querySelector('input[name="jsContact"]:checked');
        var services = document.querySelectorAll('input[name="jsServices"]:checked');
        var projectType = document.getElementById("jsProjectType").value;
        var deadline = document.getElementById("jsDeadline").value;
        var message = document.getElementById("jsMessage").value.trim();

        // Clear old errors
        clearErrors();

        // Check name
        if (fullname === "") {
            showError("fullnameError", "Full name is required.");
            isValid = false;
        } else if (fullname.length < 2) {
            showError("fullnameError", "Name must be at least 2 characters.");
            isValid = false;
        }

        // Check email
        if (email === "") {
            showError("emailError", "Email is required.");
            isValid = false;
        } else if (!email.includes("@") || !email.includes(".")) {
            showError("emailError", "Please enter a valid email address.");
            isValid = false;
        }

        // Check password
        if (password === "") {
            showError("passwordError", "Password is required.");
            isValid = false;
        } else if (password.length < 6) {
            showError("passwordError", "Password must be at least 6 characters.");
            isValid = false;
        }

        // Check contact method
        if (!contactMethod) {
            showError("contactError", "Please select a contact method.");
            isValid = false;
        }

        // Check services
        if (services.length === 0) {
            showError("servicesError", "Please select at least one service.");
            isValid = false;
        }

        // Check project type
        if (projectType === "") {
            showError("projectTypeError", "Please select a project type.");
            isValid = false;
        }

        // Check deadline
        if (deadline === "") {
            showError("deadlineError", "Please select a deadline.");
            isValid = false;
        } else {
            var today = new Date().toISOString().split("T")[0];
            if (deadline < today) {
                showError("deadlineError", "Deadline must be in the future.");
                isValid = false;
            }
        }

        // Check message
        if (message === "") {
            showError("messageError", "Please enter a message.");
            isValid = false;
        } else if (message.length < 10) {
            showError("messageError", "Message must be at least 10 characters.");
            isValid = false;
        }

        // Show success if everything is valid
        if (isValid) {
            var successDiv = document.getElementById("formSuccess");
            successDiv.style.display = "block";
            successDiv.textContent = "Form submitted successfully! Thank you, " + fullname + ".";
        }
    });
}

// Show error message next to a field
function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

// Clear all error messages
function clearErrors() {
    var errors = document.querySelectorAll(".text-danger");
    for (var i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
    var successDiv = document.getElementById("formSuccess");
    if (successDiv) {
        successDiv.style.display = "none";
    }
}