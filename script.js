document.querySelectorAll('.question').forEach(q => {
    q.onclick = () => {
        const item = q.parentElement;
        item.classList.toggle('active');
    };
});

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById('newEmail').value;
        const password = document.getElementById('newPassword').value;
        let users = JSON.parse(localStorage.getItem('all_users')) || [];
        if (users.find(u => u.email === email)) {
            alert("Email already registered!");
            return;
        }
        users.push({ email, password });
        localStorage.setItem('all_users', JSON.stringify(users));
        alert("Account created! Please login.");
        window.location.href = 'login.html';
    };
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        let users = JSON.parse(localStorage.getItem('all_users')) || [];
        const userFound = users.find(u => u.email === email && u.password === password);
        if (userFound) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            window.location.href = 'index.html';
        } else {
            alert("Invalid email or password!");
        }
    };
}

window.onload = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userEmail = localStorage.getItem('userEmail');
    const authBtn = document.getElementById('authBtn');
    if (isLoggedIn === 'true' && authBtn) {
        authBtn.innerHTML = `<span style="color:yellow; font-weight:bold;">Hi, ${userEmail.split('@')[0]}</span> | <span id="logout" style="cursor:pointer; text-decoration:underline; color:white;">Logout</span>`;
        document.getElementById('logout').onclick = () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            location.reload();
        };
    }
};