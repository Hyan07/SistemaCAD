// Módulo Dashboard
class DashboardModule {
    constructor() {
        this.stats = {
            ocorrencias: 0,
            viaturas: 0,
            equipes: 0,
            usuarios: 0
        };
    }

    async render() {
        const content = `
            <div class="fade-in">
                <h1 class="mb-20">Dashboard</h1>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-icon blue">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="stat-info">
                            <h3 id="stat-ocorrencias">0</h3>
                            <p>Ocorrências</p>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-icon green">
                            <i class="fas fa-car"></i>
                        </div>
                        <div class="stat-info">
                            <h3 id="stat-viaturas">0</h3>
                            <p>Viaturas</p>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-icon orange">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-info">
                            <h3 id="stat-equipes">0</h3>
                            <p>Equipes</p>
                        </div>
                    </div>
                    
                    <div class="stat-card ${authManager.isAdmin() ? '' : 'hidden'}">
                        <div class="stat-icon red">
                            <i class="fas fa-user-cog"></i>
                        </div>
                        <div class="stat-info">
                            <h3 id="stat-usuarios">0</h3>
                            <p>Usuários</p>
                        </div>
                    </div>
                </div>

                <div class="table-container">
                    <div class="table-header">
                        <h2>Ocorrências Recentes</h2>
                        <button class="btn-primary" onclick="app.loadModule('ocorrencias')">
                            <i class="fas fa-plus"></i>
                            Nova Ocorrência
                        </button>
                    </div>
                    <div style="padding: 25px;">
                        <table class="data-table" id="recent-ocorrencias">
                            <thead>
                                <tr>
                                    <th>Data/Hora</th>
                                    <th>Tipo</th>
                                    <th>Local</th>
                                    <th>Viatura</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colspan="5" class="text-center">Carregando...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('content-area').innerHTML = content;
        await this.loadStats();
        await this.loadRecentOcorrencias();
    }

    async loadStats() {
        try {
            Utils.showLoading();

            const [ocorrencias, viaturas, equipes, usuarios] = await Promise.all([
                apiClient.getOcorrencias(),
                apiClient.getViaturas(),
                apiClient.getEquipes(),
                authManager.isAdmin() ? apiClient.getUsuarios() : Promise.resolve([])
            ]);

            this.stats.ocorrencias = ocorrencias.length;
            this.stats.viaturas = viaturas.length;
            this.stats.equipes = equipes.length;
            this.stats.usuarios = usuarios.length;

            document.getElementById('stat-ocorrencias').textContent = this.stats.ocorrencias;
            document.getElementById('stat-viaturas').textContent = this.stats.viaturas;
            document.getElementById('stat-equipes').textContent = this.stats.equipes;
            
            if (authManager.isAdmin()) {
                document.getElementById('stat-usuarios').textContent = this.stats.usuarios;
            }

        } catch (error) {
            console.error('Erro ao carregar estatísticas:', error);
        } finally {
            Utils.hideLoading();
        }
    }

    async loadRecentOcorrencias() {
        try {
            const ocorrencias = await apiClient.getOcorrencias();
            const tbody = document.querySelector('#recent-ocorrencias tbody');
            
            if (ocorrencias.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma ocorrência encontrada</td></tr>';
                return;
            }

            const recentOcorrencias = ocorrencias.slice(0, 10);
            tbody.innerHTML = recentOcorrencias.map(ocorrencia => `
                <tr>
                    <td>${Utils.formatDate(ocorrencia.data_hora)}</td>
                    <td>${ocorrencia.tipo_ocorrencia || 'N/A'}</td>
                    <td>${ocorrencia.local_bairro}, ${ocorrencia.local_cidade}</td>
                    <td>${ocorrencia.viatura_prefixo || 'N/A'}</td>
                    <td><span class="badge info">Registrada</span></td>
                </tr>
            `).join('');

        } catch (error) {
            console.error('Erro ao carregar ocorrências recentes:', error);
            const tbody = document.querySelector('#recent-ocorrencias tbody');
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">Erro ao carregar dados</td></tr>';
        }
    }
}

// Instância global do módulo dashboard
const dashboardModule = new DashboardModule();

