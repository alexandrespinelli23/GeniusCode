// ============================================
// GeniusCode Pro - JavaScript Principal
// ============================================

// Função para mostrar notificações
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    if (type === 'error') {
        notification.style.background = '#EF4444';
    } else if (type === 'warning') {
        notification.style.background = '#F59E0B';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Função para validar email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Função para validar senha
function validatePassword(password) {
    return password.length >= 8;
}

// Função para salvar dados no localStorage
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Função para carregar dados do localStorage
function loadFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// Função para fazer logout
function logout() {
    localStorage.removeItem('geniusCodeUser');
    localStorage.removeItem('geniusCodeMessages');
    window.location.href = 'index.html';
}

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    console.log('GeniusCode Pro carregado');
});
