const API_BASE = '/api/v1/patients';

async function apiRequest(path = '', options = {}) {
    const headers = { Accept: 'application/json' };
    if (options.body) {
        headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(`${API_BASE}${path}`, { ...options, headers });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) {
        throw new Error(extractMessage(data, response.status));
    }
    return data;
}

function extractMessage(data, status) {
    if (data && data.errors && typeof data.errors === 'object') {
        return Object.values(data.errors).join(' ');
    }
    return (data && data.message) || `Request failed with status ${status}`;
}

function showAlert(message, type = 'success', containerId = 'alertBox') {
    const box = document.getElementById(containerId);
    if (!box) return;

    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.setAttribute('role', 'alert');
    alert.innerHTML = `${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>`;
    box.replaceChildren(alert);
    setTimeout(() => alert.remove(), 5000);
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

function highlightActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach(link => {
        if (link.getAttribute('href') === page) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });
}

document.addEventListener('DOMContentLoaded', highlightActiveNav);