alert("APP.JS ISHLADI");
console.log("APP.JS OK");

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
        this.setupEventListeners();
        this.checkAuthentication();
    }

    setupEventListeners() {
        this.elements.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target));
        });

        this.elements.loginForm.addEventListener('submit', (e) => this.handleLogin(e));

        this.elements.registerForm.addEventListener('submit', (e) => this.handleRegister(e));
    }


    switchTab(clickedTab) {
        const tabName = clickedTab.dataset.tab;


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


document.addEven