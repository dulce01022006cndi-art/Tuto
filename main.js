// HASH seguro
async function hash(text) {
    const msgUint8 = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
}

// REGISTRO
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const pass = await hash(document.getElementById("password").value);

        localStorage.setItem(email, JSON.stringify({name, pass}));

        alert("Registro exitoso!");
        window.location.href = "login.html";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const pass = await hash(document.getElementById("password").value);

        const user = JSON.parse(localStorage.getItem(email));

        if (!user) return alert("Usuario no registrado");

        if (user.pass === pass) {
            alert("Bienvenido " + user.name);
            window.location.href = "index.html";
        } else {
            alert("Contraseña incorrecta");
        }
    });
}
