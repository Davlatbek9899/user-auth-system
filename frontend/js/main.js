const CONFIG = {
    API_URL: 'http://localhost:8000',
    TOKEN_KEY: 'auth_token',
    ENDPOINTS: {
        REGISTER: '/register',
        LOGIN: '/login',
        LOGOUT: '/logout',
        ME: '/users/me'
    }
};


const utils = {
    storage: {
        set: (key, value) => localStorage.setItem(key, value),
        get: (key) => localStorage.getItem(key),
        remove: (key) => localStorage.removeItem(key),
        clear: () => localStorage.clear()
    },

    formatDate: (dateString) => {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('uz-UZ', options);
    },

    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    isValidPassword: (password) => {
        return password.length >= 6;
    },

    show: (element) => {
        if (element) element.classList.remove('hidden');
    },

    hide: (element) => {
        if (element) element.classList.add('hidden');
    },

    setLoading: (button, isLoading) => {
        if (!button) return;

        const btnText = button.querySelector('.btn-text');
        const btnLoader = button.querySelector('.btn-loader');

        if (isLoading) {
            button.classList.add('loading');
            if (btnText) btnText.classList.add('hidden');
            if (btnLoader) btnLoader.classList.remove('hidden');
        } else {
            button.classList.remove('loading');
            if (btnText) btnText.classList.remove('hidden');
            if (btnLoader) btnLoader.classList.add('hidden');
        }
    }
};


class AuthManager {
    constructor() {
        this.token = utils.storage.get(CONFIG.TOKEN_KEY);
    }

    async apiRequest(endpoint, method = 'GET', body = null, requiresAuth = false) {
        const headers = {
            'Content-Type': 'application/json'
        };

        if (requiresAuth && this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const options = {
            method,
            headers
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        try {
            const response = await fetch(`${CONFIG.API_URL}${endpoint}`, options);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Something went wrong');
            }

            return { success: true, data };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async register(email, username, password) {
        const result = await this.apiRequest(
            CONFIG.ENDPOINTS.REGISTER,
            'POST',
            { email, username, password }
        );
        return result;
    }

    async login(username, password) {
        const result = await this.apiRequest(
            CONFIG.ENDPOINTS.LOGIN,
            'POST',
            { username, password }
        );

        if (result.success) {
            this.token = result.data.access_token;
            utils.storage.set(CONFIG.TOKEN_KEY, this.token);
        }

        return result;
    }

    async getCurrentUser() {
        if (!this.token) {
            return { success: false, error: 'No token found' };
        }

        const result = await this.apiRequest(
            CONFIG.ENDPOINTS.ME,
            'GET',
            null,
            true
        );

        return result;
    }

    async logout() {
        if (this.token) {
            await this.apiRequest(
                CONFIG.ENDPOINTS.LOGOUT,
                'POST',
                null,
                true
            );
        }

        this.token = null;
        utils.storage.remove(CONFIG.TOKEN_KEY);
        window.location.reload();
    }

    isAuthenticated() {
        return !!this.token;
    }

    validateRegistration(email, username, password, confirmPassword) {
        if (!email || !username || !password || !confirmPassword) {
            return { valid: false, message: 'Barcha maydonlarni to\'ldiring' };
        }

        if (!utils.isValidEmail(email)) {
            return { valid: false, message: 'Email manzil noto\'g\'ri' };
        }

        if (username.length < 3) {
            return { valid: false, message: 'Username kamida 3 ta belgidan iborat bo\'lishi kerak' };
        }

        if (!utils.isValidPassword(password)) {
            return { valid: false, message: 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak' };
        }

        if (password !== confirmPassword) {
            return { valid: false, message: 'Parollar mos kelmadi' };
        }

        return { valid: true };
    }

    validateLogin(username, password) {
        if (!username || !password) {
            return { valid: false, message: 'Barcha maydonlarni to\'ldiring' };
        }

        if (username.length < 3) {
            return { valid: false, message: 'Username noto\'g\'ri' };
        }

        return { valid: true };
    }
}


class UIManager {
    constructor() {
        this.elements = {
            loginForm: document.getElementById('loginForm'),
            registerForm: document.getElementById('registerForm'),
            userDashboard: document.getElementById('userDashboard'),
            tabs: document.querySelectorAll('.tab'),
            messageAlert: document.getElementById('messageAlert'),
            displayUsername: document.getElementById('displayUsername'),
            displayEmail: document.getElementById('displayEmail'),
            displayCreatedAt: document.getElementById('displayCreatedAt')
        };

        this.init();
    }

    init() {
        console.log('UI Manager initialized');
        this.setupEventListeners();
        this.checkAuthentication();
    }

    setupEventListeners() {
        this.elements.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                console.log('Tab clicked:', e.target.dataset.tab);
                this.switchTab(e.target);
            });
        });


        this.elements.loginForm.addEventListener('submit', (e) => this.handleLogin(e));


        this.elements.registerForm.addEventListener('submit', (e) => this.handleRegister(e));
    }

    switchTab(clickedTab) {
        const tabName = clickedTab.dataset.tab;
        console.log('Switching to tab:', tabName);


        this.elements.tabs.forEach(tab => tab.classList.remove('active'));
        clickedTab.classList.add('active');

        utils.hide(this.elements.loginForm);
        utils.hide(this.elements.registerForm);

        if (tabName === 'login') {
            utils.show(this.elements.loginForm);
        } else if (tabName === 'register') {
            utils.show(this.elements.registerForm);
        }

        this.hideAlert();
    }

    showAlert(message, type = 'success') {
        const alertClasses = {
            success: 'alert-success',
            error: 'alert-error',
            warning: 'alert-warning'
        };

        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠'
        };

        this.elements.messageAlert.className = `alert ${alertClasses[type]}`;
        this.elements.messageAlert.querySelector('.alert-icon').textContent = icons[type];
        this.elements.messageAlert.querySelector('.alert-text').textContent = message;

        utils.show(this.elements.messageAlert);

        setTimeout(() => this.hideAlert(), 5000);
    }

    hideAlert() {
        utils.hide(this.elements.messageAlert);
    }

    async handleLogin(e) {
        e.preventDefault();

        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;
        const submitBtn = e.target.querySelector('.btn');

        const validation = authManager.validateLogin(username, password);
        if (!validation.valid) {
            this.showAlert(validation.message, 'error');
            return;
        }

        utils.setLoading(submitBtn, true);

        const result = await authManager.login(username, password);

        utils.setLoading(submitBtn, false);

        if (result.success) {
            this.showAlert('Muvaffaqiyatli kirdingiz!', 'success');
            setTimeout(() => this.loadUserDashboard(), 1000);
        } else {
            this.showAlert(result.error || 'Login muvaffaqiyatsiz', 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();

        const email = document.getElementById('registerEmail').value.trim();
        const username = document.getElementById('registerUsername').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const submitBtn = e.target.querySelector('.btn');

        const validation = authManager.validateRegistration(email, username, password, confirmPassword);
        if (!validation.valid) {
            this.showAlert(validation.message, 'error');
            return;
        }

        utils.setLoading(submitBtn, true);

        const result = await authManager.register(email, username, password);

        utils.setLoading(submitBtn, false);

        if (result.success) {
            this.showAlert('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Endi kirish mumkin.', 'success');

            e.target.reset();

            setTimeout(() => {
                const loginTab = document.querySelector('[data-tab="login"]');
                this.switchTab(loginTab);
            }, 2000);
        } else {
            this.showAlert(result.error || 'Ro\'yxatdan o\'tish muvaffaqiyatsiz', 'error');
        }
    }

    async loadUserDashboard() {
        const result = await authManager.getCurrentUser();

        if (result.success) {
            const user = result.data;

            utils.hide(this.elements.loginForm);
            utils.hide(this.elements.registerForm);
            document.querySelector('.tabs').style.display = 'none';

            this.elements.displayUsername.textContent = user.username;
            this.elements.displayEmail.textContent = user.email;
            this.elements.displayCreatedAt.textContent = utils.formatDate(user.created_at);

            utils.show(this.elements.userDashboard);
        } else {
            authManager.logout();
        }
    }

    async checkAuthentication() {
        if (authManager.isAuthenticated()) {
            await this.loadUserDashboard();
        }
    }
}

let authManager;
let uiManager;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    authManager = new AuthManager();
    uiManager = new UIManager();
    console.log('App initialized successfully!');
});