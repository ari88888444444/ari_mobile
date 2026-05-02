// User authentication state
let currentUser = null;

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check localStorage first, then sessionStorage
    const savedUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
});

// Show Sign In Modal
function showSignInModal() {
    document.getElementById('signinModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close Sign In Modal
function closeSignInModal() {
    document.getElementById('signinModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
}

// Show Register Modal
function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Register Modal
function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Switch to Register from Sign In
function switchToRegister() {
    closeSignInModal();
    showRegisterModal();
}

// Switch to Sign In from Register
function switchToSignIn() {
    closeRegisterModal();
    showSignInModal();
}

// Sign In functionality
function signIn(event) {
    event.preventDefault();
    
    const email = document.getElementById('signinEmail').value;
    const password = document.getElementById('signinPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        
        // Remove password from user object before storing
        const userToStore = {
            id: user.id,
            name: user.name,
            email: user.email
        };
        
        if (rememberMe) {
            localStorage.setItem('currentUser', JSON.stringify(userToStore));
            sessionStorage.removeItem('currentUser');
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(userToStore));
            localStorage.removeItem('currentUser');
        }
        
        alert('Successfully signed in!');
        closeSignInModal();
        updateUIForLoggedInUser();
        
        // Clear form
        document.getElementById('signinForm').reset();
    } else {
        alert('Invalid email or password!');
    }
}

// Register functionality
function register(event) {
    event.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const termsAccepted = document.getElementById('terms').checked;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields!');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }

    if (!termsAccepted) {
        alert('Please accept the Terms of Service and Privacy Policy');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address!');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.some(u => u.email === email)) {
        alert('User with this email already exists!');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        registeredAt: new Date().toISOString()
    };

    // Save user
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! Please sign in.');
    closeRegisterModal();
    
    // Clear form
    document.getElementById('registerForm').reset();
    
    // Show sign in modal
    setTimeout(() => {
        showSignInModal();
    }, 500);
}

// Logout functionality
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    updateUIForLoggedOutUser();
    alert('Successfully logged out!');
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const signinBtn = document.querySelector('.signin-btn');
    const registerBtn = document.querySelector('.register-btn');
    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    
    if (signinBtn) signinBtn.style.display = 'none';
    if (registerBtn) registerBtn.style.display = 'none';
    
    if (userProfile) {
        userProfile.style.display = 'flex';
        if (userName) userName.textContent = currentUser.name.split(' ')[0]; // Show first name
    }
}

// Update UI for logged out user
function updateUIForLoggedOutUser() {
    const signinBtn = document.querySelector('.signin-btn');
    const registerBtn = document.querySelector('.register-btn');
    const userProfile = document.getElementById('userProfile');
    
    if (signinBtn) signinBtn.style.display = 'inline-block';
    if (registerBtn) registerBtn.style.display = 'inline-block';
    
    if (userProfile) userProfile.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const signinModal = document.getElementById('signinModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target === signinModal) {
        closeSignInModal();
    }
    if (event.target === registerModal) {
        closeRegisterModal();
    }
}

// Handle Escape key press
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeSignInModal();
        closeRegisterModal();
    }
});

// Make functions globally available
window.showSignInModal = showSignInModal;
window.showRegisterModal = showRegisterModal;
window.closeSignInModal = closeSignInModal;
window.closeRegisterModal = closeRegisterModal;
window.switchToRegister = switchToRegister;
window.switchToSignIn = switchToSignIn;
window.signIn = signIn;
window.register = register;
window.logout = logout;