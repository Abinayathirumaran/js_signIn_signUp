
// SignupForm
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();


        const name = document.getElementById("name");
        const email = document.getElementById("signupMail");
        const phone = document.getElementById("phone");
        const city = document.getElementById("city");
        const password = document.getElementById("signupPassword");
        const confirmPassword = document.getElementById("confirmPassword");

        const errors = document.querySelectorAll(".error");
        errors.forEach(err => err.textContent = "");             //clear all error msgs 

        let isValid = true;

        // Trim Values

        const nameTrim = name.value.trim();
        const emailTrim = email.value.trim();
        const phoneTrim = phone.value.trim();
        const cityTrim = city.value.trim();
        const passwordTrim = password.value.trim();
        const confirmPasswordTrim = confirmPassword.value.trim();


        // Regex patterns
        const nameRegex = /^[A-Za-z ]{3,}$/; //name pattern - should contain letters minumum 3 letters
        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;  //mail pattern - Anything before @, but after that only mail.com — nothing else allowed.
        const cityRegex = /^[A-Za-z ]+$/;  //city pattern - The input should contain only letters and spaces, nothing else.
        const phoneRegex = /^\d{10}$/; //should contain minimum 10 digits
        const passwordRegex = /^[a-zA-Z0-9._$-*@!#]{8,}$/; //Password must be at least 8 characters long and can only contain letters, numbers, and these symbols: . _ $ - * @ ! #”

        if (nameTrim === "") {
            document.getElementById("username-error").innerText = "User name is required";
            isValid = false;
        } else if (!nameRegex.test(nameTrim)) {
            document.getElementById("username-error").innerText = "Invalid Username";
            isValid = false;
        }
        if (emailTrim === "") {
            document.getElementById("email-error").innerText = "Email is required";
            isValid = false;
        } else if (!emailRegex.test(emailTrim)) {
            document.getElementById("email-error").innerText = "Invalid Email";
            isValid = false;
        }
        if (phoneTrim === "") {
            document.getElementById("phone-error").innerText = "Phonenumber is required";
            isValid = false;
        } else if (!phoneRegex.test(phoneTrim)) {
            document.getElementById("phone-error").innerText = "Invalid phone number";
            isValid = false;
        }
        if (cityTrim === "") {
            document.getElementById("city-error").innerText = "City is required";
            isValid = false;
        } else if (!cityRegex.test(cityTrim)) {
            document.getElementById("city-error").innerText = "Invalid city name";
            isValid = false;
        }
        if (passwordTrim === "") {
            document.getElementById("password-error").innerText = "Password is required";
            isValid = false;
        } else if (!passwordRegex.test(passwordTrim)) {
            document.getElementById("password-error").innerText = "Invalid password";
            isValid = false;
        }
        if (confirmPasswordTrim === "") {
            document.getElementById("confirmPassword-error").innerText = "Reenter the password";
            isValid = false;
        } else if (passwordTrim !== confirmPasswordTrim) {
            document.getElementById("confirmPassword-error").innerText = "Password mismatch";
            isValid = false;
        }

        if (isValid) {
            const user = {
                name: nameTrim,
                userMail: emailTrim,
                userPassword: passwordTrim,
                city: cityTrim,
                phone: phoneTrim
            };

            localStorage.setItem("user", JSON.stringify(user));
            alert("Signup successful!");
            window.location.href = "index.html";
        }
    })

}

// Password - Hide and Show 
const toggleIcons = document.querySelectorAll(".toggle-icon");

toggleIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        const fieldId = icon.getAttribute("data-target");
        const field = document.getElementById(fieldId);

        if (field.type === "password") {
            field.type = "text";
            icon.classList.remove("bi-eye");
            icon.classList.add("bi-eye-slash");
        } else {
            field.type = "password";
            icon.classList.remove("bi-eye-slash");
            icon.classList.add("bi-eye");
        }
    });
});

// LoginForm
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const loginEmail = document.getElementById("loginMail").value;
        const loginPassword = document.getElementById("loginPassword").value;

        const storedUserData = JSON.parse(localStorage.getItem("user"));

        if (!storedUserData) {
            alert("No user found . Please register first");
            return;
        }
        if (loginEmail === storedUserData.userMail && loginPassword === storedUserData.userPassword) {
            localStorage.setItem("isLoggedin", true);
            window.location.href = "dashboard.html";
        }
        else {
            alert("Invalid Credentials");
        }

    }

    )
}

// Dashboard

const welcomeText = document.getElementById("welcomeText");

if (welcomeText) {
    const isLoggedin = localStorage.getItem("isLoggedin");

    if (!isLoggedin) {
        window.location.href = "index.html"
    }
    const storedUserData = JSON.parse(localStorage.getItem("user"));
    const date = new Date().toDateString();
    document.getElementById("date").innerText;

    welcomeText.innerHTML =
        
        `
<div class="dashboard_container">
        <header class="item header d-flex justify-content-between">
        <div class="text-light">🍃 ADVENTURE</div>
        <div class="text-light p-3"><i class="bi bi-person-circle"></i> ${storedUserData.name}</div>
        </header>

        
        <aside class="item sidebar">
        <div class="d-flex flex-column gap-3 fs-5">
        <p><i class="bi bi-house text-light"></i> <a href="index.html" class="text-decoration-none text-light">Home</a></p>
        <p><i class="bi bi-airplane text-light"></i> <a href="#explore" class="text-decoration-none text-light">Explore</a></p>
        <p><i class="bi bi-headphones text-light"></i> <a href="#explore" class="text-decoration-none text-light ">Contact</a> </p>
        <p class="text-light"><i class="bi bi-gear"></i> Settings</p>
        <p id="logout" style="cursor:pointer; color:red;">
                <i class="bi bi-box-arrow-right"></i> Logout
            </p>
        <div>
        </aside>

        <main class="item content d-flex gap-5">

    <!-- TOP SECTION -->
        <div class="mb-4 text-light">
        <h4>Welcome ${storedUserData.name}</h4>
        <p class="text-light" style="font-size: 14px;">
            Adventure starts on ${date} - where will you go next?
        </p>
        <div >
        <img src="/assets/offer.png" alt="" class="img-fluid custom-img">
        </div>
       </div>

    <!-- CARD SECTION -->
    <div>
    <div class="d-flex gap-3 flex-wrap justify-content-center">

        <div class="card shadow-sm p-3 text-light fs-5 ">
            <h6 class="text-center">Your Profile</h6>
            <p><small>User Name: ${storedUserData.name}</small></p>
            <p><small>Email Id: ${storedUserData.userMail}</small></p>
            <p><small>Phone: ${storedUserData.phone}</small></p>
            <p><small>City: ${storedUserData.city}</small></p>
        </div>

    </div>

</main>
        <footer class="item footer"> <p class="text-secondary fs-5 d-flex small">&copy copyright 2026. Abinaya</p></footer>
</div>
`

}

// Logout
const logOut = document.getElementById("logout");

if (logOut) {
    logOut.addEventListener("click", () => {
        localStorage.removeItem("isLoggedin");
        window.location.href = "index.html";
    });
}

// login page view

const loginBtn = document.getElementById("loginBtn");
const loginSection = document.getElementById("loginSection");

loginBtn.addEventListener("click", () => {

    loginSection.classList.toggle("hidden"); // this line add hidden & remove hidden class

    if (!loginSection.classList.contains("hidden")) {      //  If login section is visible (not hidden)
        setTimeout(() => {
            loginSection.scrollIntoView({
                behavior: "smooth"
            });
        }, 100);
    }

});