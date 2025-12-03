// auth.js - almacenamiento de ejemplo en localStorage (no para producción)
// Hash SHA-256 (Web Crypto) para ejemplo de buenas prácticas cliente.
async function hashText(text){
  const enc = new TextEncoder();
  const data = enc.encode(text);
  const h = await crypto.subtle.digest('SHA-256', data);
  const arr = Array.from(new Uint8Array(h));
  return arr.map(b => b.toString(16).padStart(2,'0')).join('');
}

function getUsers(){
  const raw = localStorage.getItem('users_demo');
  return raw ? JSON.parse(raw) : [];
}
function saveUsers(users){
  localStorage.setItem('users_demo', JSON.stringify(users));
}

// Registro
if(document.getElementById('registerForm')){
  const form = document.getElementById('registerForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim().toLowerCase();
    const pwd = form.password.value;
    const msgEl = document.getElementById('regMsg');

    const users = getUsers();
    if(users.some(u => u.email === email)){
      msgEl.style.color = 'crimson';
      msgEl.textContent = 'Ya existe una cuenta con ese correo.';
      return;
    }
    const pwdHash = await hashText(pwd);
    users.push({name, email, password: pwdHash, created: Date.now()});
    saveUsers(users);
    msgEl.style.color = 'green';
    msgEl.textContent = 'Cuenta creada. Redirigiendo...';
    setTimeout(()=> location.href = 'login.html', 900);
  });
}

// Login
if(document.getElementById('loginForm')){
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.email.value.trim().toLowerCase();
    const pwd = form.password.value;
    const msgEl = document.getElementById('loginMsg');

    const users = getUsers();
    const user = users.find(u => u.email === email);
    if(!user){
      msgEl.textContent = 'Usuario no encontrado';
      return;
    }
    const pwdHash = await hashText(pwd);
    if(pwdHash !== user.password){
      msgEl.textContent = 'Contraseña incorrecta';
      return;
    }

    // Sesión simple
    localStorage.setItem('session_demo', JSON.stringify({email: user.email, name: user.name, loggedAt: Date.now()}));
    msgEl.style.color = 'green';
    msgEl.textContent = '¡Bienvenido! Redirigiendo...';
    setTimeout(()=> location.href = 'index.html', 700);
  });
}

// Mostrar nombre de sesión en headers si existe (opcional)
document.addEventListener('DOMContentLoaded', () => {
  const s = localStorage.getItem('session_demo');
  if(!s) return;
  try{
    const user = JSON.parse(s);
    const nav = document.querySelector('.top-nav');
    if(nav){
      const el = document.createElement('span');
      el.className = 'user-greet';
      el.textContent = `Hola, ${user.name}`;
      el.style.marginLeft = '12px';
      el.style.fontWeight = '700';
      nav.appendChild(el);
    }
  }catch(e){}
});
