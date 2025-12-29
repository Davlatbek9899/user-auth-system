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

window.authManager = new AuthManager();