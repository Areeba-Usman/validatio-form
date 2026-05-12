document.addEventListener('submit', (e) => {
    const activeForm = e.target;

    // --- 1. SIGNUP LOGIC (index.html) ---
    if (activeForm.id === "signup-form") {
        const pass = activeForm.querySelector('input[name="password"]').value;
        const confirmPass = activeForm.querySelector('input[name="repeat-password"]').value;

        if (pass !== confirmPass) {
            e.preventDefault(); 
            alert("❌ Error: Passwords not match!");
        } else {
            e.preventDefault(); 
            alert("✅ Signup Successful!");
            window.location.href = "login.html"; 
        }
    }

    // --- 2. LOGIN LOGIC (login.html) ---
    if (activeForm.id === "login-form") {
        e.preventDefault(); 
        
        const email = activeForm.querySelector('input[name="email"]').value;
        const pass = activeForm.querySelector('input[name="password"]').value;

        
        if (email === "areeba@gmail.com" && pass === "12345") {
            alert("✅ Login Successful! Welcome Home.");
            window.location.href = "home.html"; 
        } else {
            alert("❌ Password not match");
        }
    }
});