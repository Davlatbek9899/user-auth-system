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

window.CONFIG = CONFIG;
window.utils = utils;