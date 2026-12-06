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

/**
 * Shows a popup notification in the center of the screen.
 * type: 'success' (green) | 'danger' (red) | 'info' (blue)
 */
function showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container position-fixed top-50 start-50 translate-middle p-3';
        document.body.appendChild(container);
    }

    const colorClass = {
        success: 'text-bg-success',
        danger: 'text-bg-danger',
        info: 'text-bg-primary'
    }[type] || 'text-bg-primary';

    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center border-0 shadow-lg ${colorClass}`;
    toastEl.style.minWidth = '340px';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.innerHTML = `
        <div class="d-flex">
            <div class="toast-body fw-semibold text-center fs-6 py-3 flex-grow-1">${escapeHtml(message)}</div>
            <button type="button" class="btn-close btn-close-white me-3 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>`;

    container.appendChild(toastEl);
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());

    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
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