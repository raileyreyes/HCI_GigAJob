document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.querySelector(".btn-login");

    loginBtn.addEventListener("click", function (event) {
        event.preventDefault(); // prevent reload
        window.location.href = "home.html"; // redirect to home
    });
});
