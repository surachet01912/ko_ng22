const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const chars = "0123456789ABCDEFS@#$%&";
const drops = Array(Math.floor(canvas.width / 20)).fill(1);

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00ff41";
    ctx.font = "15px monospace";
    drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 33);

function checkLogin() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const box = document.getElementById("box");
    const msg = document.getElementById("msg");

    if (user === "admin" && pass === "123456") {
        document.getElementById("loginContent").style.display = "none";
        document.getElementById("welcomeContent").style.display = "block";
    } else {
        box.classList.add("error-effect");
        msg.innerText = "username!!!";
        setTimeout(() => box.classList.remove("error-effect"), 500);
    }
}

function goBack() {
    document.getElementById("welcomeContent").style.display = "none";
    document.getElementById("loginContent").style.display = "block";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("msg").innerText = "";
}