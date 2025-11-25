let icon1 = document.getElementById("icon1");
let icon2 = document.getElementById("icon2");
let inp1 = document.getElementById("inp1");
let heading = document.getElementById("heading");
let span = document.getElementById("span");
let regex = /^(?=.*[0-9])(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>\/?\\|`~]).{11,}$/;


icon1.onclick = () => {
    icon2.style.display = "block";
    icon1.style.display = "none";
    inp1.type = "text";
}

icon2.onclick = () => {
    icon2.style.display = "none";
    icon1.style.display = "block";
    inp1.type = "password";
}

inp1.addEventListener("input", function (e) {
    if (inp1.value.length > 0) {
        if (inp1.value.length <= 5) {
            span.textContent = "Weak";
            span.style.color = "#ff3636";
        } else if (inp1.value.length <= 10) {
            span.textContent = "Medium";
            span.style.color = "#2a67ebff";
        } else if (inp1.value.length > 10 && regex.test(inp1.value)) {
            span.textContent = "Strong";
            span.style.color = "#77f114ff";
        } else {
            span.textContent = "1 number & 1 symbol required";
            span.style.color = "#ff9f1c";
        }

    } else {
        span.textContent = "";
    }
});

