// Utilitários gerais
class Utils {
    static showLoading() {
        document.getElementById('loading-overlay').style.display = 'flex';
    }

    static hideLoading() {
        document.getElementById('loading-overlay').style.display = 'none';
    }

    static showModal(title, body, footer = '') {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = body;
        document.getElementById('modal-footer').innerHTML = footer;
        document.getElementById('modal-overlay').style.display = 'flex';
    }

    static hideModal() {
        document.getElementById('modal-overlay').style.display = 'none';
    }

    static showError(message) {
        this.showModal('Erro', `<p style="color: #e74c3c;">${message}</p>`, 
            '<button class="btn-secondary" onclick="Utils.hideModal()">Fechar</button>');
    }

    static showSuccess(message) {
        this.showModal('Sucesso', `<p style="color: #27ae60;">${message}</p>`, 
            '<button class="btn-primary" onclick="Utils.hideModal()">OK</button>');
    }

    static confirm(message, callback) {
        this.showModal('Confirmação', `<p>${message}</p>`, 
            `<button class="btn-secondary" onclick="Utils.hideModal()">Cancelar</button>
             <button class="btn-danger" onclick="Utils.hideModal(); (${callback})()">Confirmar</button>`);
    }

    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('pt-BR');
    }

    static formatDateInput(dateString) {
        const date = new Date(dateString);
        return date.toISOString().slice(0, 16);
    }

    static getCurrentDate() {
        return new Date().toISOString().slice(0, 16);
    }

    static validateForm(formId) {
        const form = document.getElementById(formId);
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        for (let input of inputs) {
            if (!input.value.trim()) {
                input.focus();
                this.showError(`O campo "${input.previousElementSibling.textContent}" é obrigatório.`);
                return false;
            }
        }
        return true;
    }

    static clearForm(formId) {
        const form = document.getElementById(formId);
        form.reset();
    }

    static populateSelect(selectId, options, valueKey = 'id', textKey = 'nome') {
        const select = document.getElementById(selectId);
        select.innerHTML = '<option value="">Selecione...</option>';
        
        options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option[valueKey];
            optionElement.textContent = option[textKey];
            select.appendChild(optionElement);
        });
    }

    static exportToCSV(data, filename) {
        if (!data || data.length === 0) {
            this.showError('Não há dados para exportar');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

