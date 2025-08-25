// Cliente da API
class ApiClient {
    async request(endpoint, options = {}) {
        const url = `${CONFIG.API_BASE_URL}${endpoint}`;
        const config = {
            headers: authManager.getAuthHeaders(),
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                if (response.status === 401) {
                    authManager.logout();
                    return;
                }
                throw new Error(data.error || 'Erro na requisição');
            }

            return data;
        } catch (error) {
            throw error;
        }
    }

    // Métodos genéricos
    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // Métodos específicos
    async getUsuarios() {
        return this.get(API_ENDPOINTS.USUARIOS.LIST);
    }

    async createUsuario(data) {
        return this.post(API_ENDPOINTS.USUARIOS.CREATE, data);
    }

    async updateUsuario(id, data) {
        return this.put(`${API_ENDPOINTS.USUARIOS.UPDATE}/${id}`, data);
    }

    async deleteUsuario(id) {
        return this.delete(`${API_ENDPOINTS.USUARIOS.DELETE}/${id}`);
    }

    async getViaturas() {
        return this.get(API_ENDPOINTS.VIATURAS.LIST);
    }

    async createViatura(data) {
        return this.post(API_ENDPOINTS.VIATURAS.CREATE, data);
    }

    async updateViatura(id, data) {
        return this.put(`${API_ENDPOINTS.VIATURAS.UPDATE}/${id}`, data);
    }

    async deleteViatura(id) {
        return this.delete(`${API_ENDPOINTS.VIATURAS.DELETE}/${id}`);
    }

    async getEquipes() {
        return this.get(API_ENDPOINTS.EQUIPES.LIST);
    }

    async createEquipe(data) {
        return this.post(API_ENDPOINTS.EQUIPES.CREATE, data);
    }

    async updateEquipe(id, data) {
        return this.put(`${API_ENDPOINTS.EQUIPES.UPDATE}/${id}`, data);
    }

    async deleteEquipe(id) {
        return this.delete(`${API_ENDPOINTS.EQUIPES.DELETE}/${id}`);
    }

    async getTiposOcorrencia() {
        return this.get(API_ENDPOINTS.TIPOS_OCORRENCIA.LIST);
    }

    async createTipoOcorrencia(data) {
        return this.post(API_ENDPOINTS.TIPOS_OCORRENCIA.CREATE, data);
    }

    async updateTipoOcorrencia(id, data) {
        return this.put(`${API_ENDPOINTS.TIPOS_OCORRENCIA.UPDATE}/${id}`, data);
    }

    async deleteTipoOcorrencia(id) {
        return this.delete(`${API_ENDPOINTS.TIPOS_OCORRENCIA.DELETE}/${id}`);
    }

    async getOcorrencias(filters = {}) {
        const params = new URLSearchParams(filters);
        const endpoint = `${API_ENDPOINTS.OCORRENCIAS.LIST}?${params}`;
        return this.get(endpoint);
    }

    async createOcorrencia(data) {
        return this.post(API_ENDPOINTS.OCORRENCIAS.CREATE, data);
    }

    async updateOcorrencia(id, data) {
        return this.put(`${API_ENDPOINTS.OCORRENCIAS.UPDATE}/${id}`, data);
    }

    async deleteOcorrencia(id) {
        return this.delete(`${API_ENDPOINTS.OCORRENCIAS.DELETE}/${id}`);
    }
}

// Instância global do cliente da API
const apiClient = new ApiClient();

