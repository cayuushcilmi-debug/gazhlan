// Contact
let contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = cname.value;
        let email = cemail.value;
        contactMsg.innerHTML = name && email ? "✅ Message sent" : "❌ Fill all fields";
    });
}

// Signup
let signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();
        signupMsg.innerHTML =
            sname.value && spass.value ? "✅ Signup successful" : "❌ Missing data";
    });
}

// Login
let loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        loginMsg.innerHTML =
            lname.value && lpass.value ? "✅ Login successful" : "❌ Invalid login";
    });
}