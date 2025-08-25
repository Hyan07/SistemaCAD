// Configurações da aplicação
const CONFIG = {
    API_BASE_URL: 'http://localhost:3001/api',
    APP_NAME: 'CAD - GCMP',
    VERSION: '1.0.0'
};

// Endpoints da API
const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login'
    },
    USUARIOS: {
        LIST: '/usuarios',
        CREATE: '/usuarios',
        UPDATE: '/usuarios',
        DELETE: '/usuarios'
    },
    VIATURAS: {
        LIST: '/viaturas',
        CREATE: '/viaturas',
        UPDATE: '/viaturas',
        DELETE: '/viaturas'
    },
    EQUIPES: {
        LIST: '/equipes',
        CREATE: '/equipes',
        UPDATE: '/equipes',
        DELETE: '/equipes'
    },
    TIPOS_OCORRENCIA: {
        LIST: '/tipos-ocorrencia',
        CREATE: '/tipos-ocorrencia',
        UPDATE: '/tipos-ocorrencia',
        DELETE: '/tipos-ocorrencia'
    },
    OCORRENCIAS: {
        LIST: '/ocorrencias',
        CREATE: '/ocorrencias',
        UPDATE: '/ocorrencias',
        DELETE: '/ocorrencias'
    }
};

