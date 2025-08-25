// Módulo Configurações
class ConfiguracoesModule {
    constructor() {
        this.tiposOcorrencia = [];
    }

    async render() {
        if (!authManager.isAdmin()) {
            document.getElementById('content-area').innerHTML = `
                <div class="text-center mt-20">
                    <h2>Acesso Negado</h2>
                    <p>Apenas administradores podem acessar esta seção.</p>
                </div>
            `;
            return;
        }

        const content = `
            <div class="fade-in">
                <h1 class="mb-20">Configurações</h1>

                <div class="table-container">
                    <div class="table-header">
                        <h2>Tipos de Ocorrência</h2>
                        <button class="btn-primary" onclick="configuracoesModule.showCreateForm()">
                            <i class="fas fa-plus"></i>
                            Novo Tipo
                        </button>
                    </div>
                    <div style="padding: 25px;">
                        <table class="data-table" id="tipos-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Descrição</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colspan="3" class="text-center">Carregando...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="table-container mt-20">
                    <div class="table-header">
                        <h2>Configurações Gerais</h2>
                    </div>
                    <div style="padding: 25px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Nome da Instituição</label>
                                <input type="text" id="config-instituicao" value="Guarda Civil Municipal de Passos">
                            </div>
                            <div class="form-group">
                                <label>Sigla</label>
                                <input type="text" id="config-sigla" value="GCMP">
                            </div>
                        </div>
                        <button class="btn-primary mt-20" onclick="configuracoesModule.saveConfiguracoes()">
                            <i class="fas fa-save"></i>
                            Salvar Configurações
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('content-area').innerHTML = content;
        await this.loadTiposOcorrencia();
    }

    async loadTiposOcorrencia() {
        try {
            Utils.showLoading();
            this.tiposOcorrencia = await apiClient.getTiposOcorrencia();
            this.renderTable();
        } catch (error) {
            console.error('Erro ao carregar tipos de ocorrência:', error);
            Utils.showError('Erro ao carregar tipos de ocorrência');
        } finally {
            Utils.hideLoading();
        }
    }

    renderTable() {
        const tbody = document.querySelector('#tipos-table tbody');
        
        if (this.tiposOcorrencia.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="text-center">Nenhum tipo de ocorrência encontrado</td></tr>';
            return;
        }

        tbody.innerHTML = this.tiposOcorrencia.map(tipo => `
            <tr>
                <td>${tipo.id}</td>
                <td>${tipo.descricao}</td>
                <td>
                    <button class="btn-secondary" onclick="configuracoesModule.showEditForm(${tipo.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger" onclick="configuracoesModule.deleteTipo(${tipo.id})" title="Excluir">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    showCreateForm() {
        const formHtml = this.getFormHtml();
        Utils.showModal('Novo Tipo de Ocorrência', formHtml, 
            `<button class="btn-secondary" onclick="Utils.hideModal()">Cancelar</button>
             <button class="btn-primary" onclick="configuracoesModule.saveTipo()">Salvar</button>`);
    }

    showEditForm(id) {
        const tipo = this.tiposOcorrencia.find(t => t.id === id);
        if (!tipo) return;

        const formHtml = this.getFormHtml(tipo);
        Utils.showModal('Editar Tipo de Ocorrência', formHtml, 
            `<button class="btn-secondary" onclick="Utils.hideModal()">Cancelar</button>
             <button class="btn-primary" onclick="configuracoesModule.saveTipo(${id})">Salvar</button>`);
    }

    getFormHtml(tipo = null) {
        return `
            <form id="tipo-form">
                <div class="form-group">
                    <label>Descrição *</label>
                    <input type="text" id="form-descricao" value="${tipo?.descricao || ''}" required>
                </div>
            </form>
        `;
    }

    async saveTipo(id = null) {
        if (!Utils.validateForm('tipo-form')) return;

        const data = {
            descricao: document.getElementById('form-descricao').value
        };

        try {
            Utils.showLoading();

            if (id) {
                await apiClient.updateTipoOcorrencia(id, data);
                Utils.showSuccess('Tipo de ocorrência atualizado com sucesso!');
            } else {
                await apiClient.createTipoOcorrencia(data);
                Utils.showSuccess('Tipo de ocorrência criado com sucesso!');
            }

            Utils.hideModal();
            await this.loadTiposOcorrencia();

        } catch (error) {
            console.error('Erro ao salvar tipo de ocorrência:', error);
            Utils.showError(error.message || 'Erro ao salvar tipo de ocorrência');
        } finally {
            Utils.hideLoading();
        }
    }

    deleteTipo(id) {
        Utils.confirm('Tem certeza que deseja excluir este tipo de ocorrência?', async () => {
            try {
                Utils.showLoading();
                await apiClient.deleteTipoOcorrencia(id);
                Utils.showSuccess('Tipo de ocorrência excluído com sucesso!');
                await this.loadTiposOcorrencia();
            } catch (error) {
                console.error('Erro ao excluir tipo de ocorrência:', error);
                Utils.showError(error.message || 'Erro ao excluir tipo de ocorrência');
            } finally {
                Utils.hideLoading();
            }
        });
    }

    saveConfiguracoes() {
        const instituicao = document.getElementById('config-instituicao').value;
        const sigla = document.getElementById('config-sigla').value;

        // Salvar no localStorage (em uma implementação real, seria salvo no backend)
        localStorage.setItem('config_instituicao', instituicao);
        localStorage.setItem('config_sigla', sigla);

        // Atualizar o título da página
        document.title = `CAD - ${sigla}`;
        document.querySelector('.header-left h1').textContent = `CAD - ${sigla}`;

        Utils.showSuccess('Configurações salvas com sucesso!');
    }
}

// Instância global do módulo configurações
const configuracoesModule = new ConfiguracoesModule();

