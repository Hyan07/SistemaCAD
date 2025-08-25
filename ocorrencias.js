// Módulo Ocorrências
class OcorrenciasModule {
    constructor() {
        this.ocorrencias = [];
        this.tiposOcorrencia = [];
        this.viaturas = [];
        this.equipes = [];
        this.currentFilters = {};
    }

    async render() {
        const content = `
            <div class="fade-in">
                <h1 class="mb-20">Ocorrências</h1>
                
                <div class="filters-container">
                    <div class="filters-grid">
                        <div class="form-group">
                            <label>Data Início</label>
                            <input type="date" id="filter-data-inicio">
                        </div>
                        <div class="form-group">
                            <label>Data Fim</label>
                            <input type="date" id="filter-data-fim">
                        </div>
                        <div class="form-group">
                            <label>Tipo de Ocorrência</label>
                            <select id="filter-tipo-ocorrencia">
                                <option value="">Todos</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Bairro</label>
                            <input type="text" id="filter-bairro" placeholder="Digite o bairro">
                        </div>
                        <div class="form-group">
                            <label>Viatura</label>
                            <select id="filter-viatura">
                                <option value="">Todas</option>
                            </select>
                        </div>
                    </div>
                    <div class="filters-actions">
                        <button class="btn-secondary" onclick="ocorrenciasModule.clearFilters()">
                            <i class="fas fa-times"></i>
                            Limpar
                        </button>
                        <button class="btn-primary" onclick="ocorrenciasModule.applyFilters()">
                            <i class="fas fa-search"></i>
                            Filtrar
                        </button>
                        <button class="btn-primary" onclick="ocorrenciasModule.exportData()">
                            <i class="fas fa-download"></i>
                            Exportar
                        </button>
                    </div>
                </div>

                <div class="table-container">
                    <div class="table-header">
                        <h2>Lista de Ocorrências</h2>
                        <button class="btn-primary" onclick="ocorrenciasModule.showCreateForm()">
                            <i class="fas fa-plus"></i>
                            Nova Ocorrência
                        </button>
                    </div>
                    <div style="padding: 25px;">
                        <table class="data-table" id="ocorrencias-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Data/Hora</th>
                                    <th>Tipo</th>
                                    <th>Local</th>
                                    <th>Viatura</th>
                                    <th>Equipe</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colspan="7" class="text-center">Carregando...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('content-area').innerHTML = content;
        await this.loadData();
        await this.loadOcorrencias();
    }

    async loadData() {
        try {
            Utils.showLoading();

            const [tiposOcorrencia, viaturas, equipes] = await Promise.all([
                apiClient.getTiposOcorrencia(),
                apiClient.getViaturas(),
                apiClient.getEquipes()
            ]);

            this.tiposOcorrencia = tiposOcorrencia;
            this.viaturas = viaturas;
            this.equipes = equipes;

            // Preencher selects dos filtros
            Utils.populateSelect('filter-tipo-ocorrencia', tiposOcorrencia, 'id', 'descricao');
            Utils.populateSelect('filter-viatura', viaturas, 'id', 'prefixo');

        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            Utils.showError('Erro ao carregar dados necessários');
        } finally {
            Utils.hideLoading();
        }
    }

    async loadOcorrencias() {
        try {
            Utils.showLoading();
            this.ocorrencias = await apiClient.getOcorrencias(this.currentFilters);
            this.renderTable();
        } catch (error) {
            console.error('Erro ao carregar ocorrências:', error);
            Utils.showError('Erro ao carregar ocorrências');
        } finally {
            Utils.hideLoading();
        }
    }

    renderTable() {
        const tbody = document.querySelector('#ocorrencias-table tbody');
        
        if (this.ocorrencias.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">Nenhuma ocorrência encontrada</td></tr>';
            return;
        }

        tbody.innerHTML = this.ocorrencias.map(ocorrencia => `
            <tr>
                <td>${ocorrencia.id}</td>
                <td>${Utils.formatDate(ocorrencia.data_hora)}</td>
                <td>${ocorrencia.tipo_ocorrencia || 'N/A'}</td>
                <td>${ocorrencia.local_endereco}<br><small>${ocorrencia.local_bairro}, ${ocorrencia.local_cidade}</small></td>
                <td>${ocorrencia.viatura_prefixo || 'N/A'}</td>
                <td>${ocorrencia.nome_agente1 || 'N/A'}</td>
                <td>
                    <button class="btn-secondary" onclick="ocorrenciasModule.showEditForm(${ocorrencia.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="ocorrenciasModule.deleteOcorrencia(${ocorrencia.id})" title="Excluir">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    applyFilters() {
        this.currentFilters = {
            data_inicio: document.getElementById('filter-data-inicio').value,
            data_fim: document.getElementById('filter-data-fim').value,
            tipo_ocorrencia_id: document.getElementById('filter-tipo-ocorrencia').value,
            bairro: document.getElementById('filter-bairro').value,
            viatura_id: document.getElementById('filter-viatura').value
        };

        // Remove filtros vazios
        Object.keys(this.currentFilters).forEach(key => {
            if (!this.currentFilters[key]) {
                delete this.currentFilters[key];
            }
        });

        this.loadOcorrencias();
    }

    clearFilters() {
        document.getElementById('filter-data-inicio').value = '';
        document.getElementById('filter-data-fim').value = '';
        document.getElementById('filter-tipo-ocorrencia').value = '';
        document.getElementById('filter-bairro').value = '';
        document.getElementById('filter-viatura').value = '';
        this.currentFilters = {};
        this.loadOcorrencias();
    }

    exportData() {
        if (this.ocorrencias.length === 0) {
            Utils.showError('Não há dados para exportar');
            return;
        }

        const exportData = this.ocorrencias.map(ocorrencia => ({
            ID: ocorrencia.id,
            'Data/Hora': Utils.formatDate(ocorrencia.data_hora),
            'Tipo': ocorrencia.tipo_ocorrencia || 'N/A',
            'Endereço': ocorrencia.local_endereco,
            'Bairro': ocorrencia.local_bairro,
            'Cidade': ocorrencia.local_cidade,
            'Viatura': ocorrencia.viatura_prefixo || 'N/A',
            'Agente 1': ocorrencia.nome_agente1 || 'N/A',
            'Agente 2': ocorrencia.nome_agente2 || 'N/A',
            'Agente 3': ocorrencia.nome_agente3 || 'N/A',
            'Detalhes': ocorrencia.detalhes || ''
        }));

        Utils.exportToCSV(exportData, 'ocorrencias');
    }

    showCreateForm() {
        const formHtml = this.getFormHtml();
        Utils.showModal('Nova Ocorrência', formHtml, 
            `<button class="btn-secondary" onclick="Utils.hideModal()">Cancelar</button>
             <button class="btn-primary" onclick="ocorrenciasModule.saveOcorrencia()">Salvar</button>`);
        
        this.populateFormSelects();
    }

    showEditForm(id) {
        const ocorrencia = this.ocorrencias.find(o => o.id === id);
        if (!ocorrencia) return;

        const formHtml = this.getFormHtml(ocorrencia);
        Utils.showModal('Editar Ocorrência', formHtml, 
            `<button class="btn-secondary" onclick="Utils.hideModal()">Cancelar</button>
             <button class="btn-primary" onclick="ocorrenciasModule.saveOcorrencia(${id})">Salvar</button>`);
        
        this.populateFormSelects();
    }

    getFormHtml(ocorrencia = null) {
        return `
            <form id="ocorrencia-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Tipo de Ocorrência *</label>
                        <select id="form-tipo-ocorrencia" required>
                            <option value="">Selecione...</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Endereço *</label>
                        <input type="text" id="form-endereco" value="${ocorrencia?.local_endereco || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Bairro *</label>
                        <input type="text" id="form-bairro" value="${ocorrencia?.local_bairro || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Cidade *</label>
                        <input type="text" id="form-cidade" value="${ocorrencia?.local_cidade || 'Passos'}" required>
                    </div>
                    <div class="form-group">
                        <label>Viatura</label>
                        <select id="form-viatura">
                            <option value="">Selecione...</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Equipe</label>
                        <select id="form-equipe">
                            <option value="">Selecione...</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label>Detalhes</label>
                    <textarea id="form-detalhes" rows="4">${ocorrencia?.detalhes || ''}</textarea>
                </div>
            </form>
        `;
    }

    populateFormSelects() {
        Utils.populateSelect('form-tipo-ocorrencia', this.tiposOcorrencia, 'id', 'descricao');
        Utils.populateSelect('form-viatura', this.viaturas, 'id', 'prefixo');
        Utils.populateSelect('form-equipe', this.equipes, 'id', 'nome_agente1');
    }

    async saveOcorrencia(id = null) {
        if (!Utils.validateForm('ocorrencia-form')) return;

        const data = {
            tipo_ocorrencia_id: document.getElementById('form-tipo-ocorrencia').value,
            local_endereco: document.getElementById('form-endereco').value,
            local_bairro: document.getElementById('form-bairro').value,
            local_cidade: document.getElementById('form-cidade').value,
            viatura_id: document.getElementById('form-viatura').value || null,
            equipe_id: document.getElementById('form-equipe').value || null,
            detalhes: document.getElementById('form-detalhes').value
        };

        try {
            Utils.showLoading();

            if (id) {
                await apiClient.updateOcorrencia(id, data);
                Utils.showSuccess('Ocorrência atualizada com sucesso!');
            } else {
                await apiClient.createOcorrencia(data);
                Utils.showSuccess('Ocorrência criada com sucesso!');
            }

            Utils.hideModal();
            await this.loadOcorrencias();

        } catch (error) {
            console.error('Erro ao salvar ocorrência:', error);
            Utils.showError(error.message || 'Erro ao salvar ocorrência');
        } finally {
            Utils.hideLoading();
        }
    }

    deleteOcorrencia(id) {
        Utils.confirm('Tem certeza que deseja excluir esta ocorrência?', async () => {
            try {
                Utils.showLoading();
                await apiClient.deleteOcorrencia(id);
                Utils.showSuccess('Ocorrência excluída com sucesso!');
                await this.loadOcorrencias();
            } catch (error) {
                console.error('Erro ao excluir ocorrência:', error);
                Utils.showError(error.message || 'Erro ao excluir ocorrência');
            } finally {
                Utils.hideLoading();
            }
        });
    }
}

// Instância global do módulo ocorrências
const ocorrenciasModule = new OcorrenciasModule();

