const GP = document.querySelector(".result")
const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{};:'\",./?<>\\|`~"

function GRP() {
    let password = ""
    for (let i = 0; i < 15; i++) {
        password += characters[Math.floor(Math.random() * characters.length)]
    }
    GP.textContent = password
}

function COPY() {
    const password = GP.textContent
    if (!password) return
    navigator.clipboard.writeText(password)
}

function ALERT() {
    alert("Password Copied Successfully!");
}