// Aplicação Principal
class App {
    constructor() {
        this.currentModule = null;
        this.modules = {
            dashboard: dashboardModule,
            ocorrencias: ocorrenciasModule,
            viaturas: viaturasModule,
            usuarios: usuariosModule,
            configuracoes: configuracoesModule
        };
    }

    init() {
        this.setupEventListeners();
        this.checkAuthentication();
    }

    setupEventListeners() {
        // Login form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Logout button
        document.getElementById('logout-btn').addEventListener('click', () => {
            authManager.logout();
        });

        // Navigation menu
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;
                this.loadModule(module);
            });
        });

        // Modal close
        document.getElementById('modal-close').addEventListener('click', () => {
            Utils.hideModal();
        });

        // Modal overlay click
        document.getElementById('modal-overlay').addEventListener('click', (e) => {
            if (e.target === document.getElementById('modal-overlay')) {
                Utils.hideModal();
            }
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                Utils.hideModal();
            }
        });
    }

    checkAuthentication() {
        if (authManager.isAuthenticated()) {
            this.showApp();
        } else {
            this.showLogin();
        }
    }

    showLogin() {
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('app-screen').style.display = 'none';
    }

    showApp() {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('app-screen').style.display = 'block';
        
        this.updateUserInfo();
        this.updateNavigation();
        this.loadModule('dashboard');
    }

    updateUserInfo() {
        const user = authManager.getUserInfo();
        document.getElementById('user-info').textContent = 
            `${user.nome} (${user.nivel_acesso})`;
    }

    updateNavigation() {
        const isAdmin = authManager.isAdmin();
        document.querySelectorAll('.admin-only').forEach(item => {
            item.style.display = isAdmin ? 'block' : 'none';
        });
    }

    async handleLogin() {
        const usuario = document.getElementById('login-usuario').value;
        const senha = document.getElementById('login-senha').value;
        const errorDiv = document.getElementById('login-error');

        try {
            Utils.showLoading();
            errorDiv.style.display = 'none';

            await authManager.login(usuario, senha);
            this.showApp();

        } catch (error) {
            console.error('Erro no login:', error);
            errorDiv.textContent = error.message || 'Erro no login';
            errorDiv.style.display = 'block';
        } finally {
            Utils.hideLoading();
        }
    }

    async loadModule(moduleName) {
        if (!this.modules[moduleName]) {
            console.error(`Módulo ${moduleName} não encontrado`);
            return;
        }

        try {
            // Atualizar navegação ativa
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            const activeItem = document.querySelector(`[data-module="${moduleName}"]`);
            if (activeItem) {
                activeItem.classList.add('active');
            }

            // Carregar módulo
            this.currentModule = moduleName;
            await this.modules[moduleName].render();

        } catch (error) {
            console.error(`Erro ao carregar módulo ${moduleName}:`, error);
            Utils.showError(`Erro ao carregar ${moduleName}`);
        }
    }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    app.init();
});

