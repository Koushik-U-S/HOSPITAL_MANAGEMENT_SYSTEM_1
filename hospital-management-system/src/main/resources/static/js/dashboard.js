document.addEventListener('DOMContentLoaded', loadDashboard);

async function loadDashboard() {
    try {
        const patients = await apiRequest('');
        renderStats(patients);
        renderRecent(patients);
    } catch (err) {
        showAlert(err.message, 'danger');
    }
}

function renderStats(patients) {
    const total = patients.length;
    const doctors = new Set(patients.map(p => p.assignedDoctor.trim().toLowerCase())).size;
    const avgAge = total ? Math.round(patients.reduce((sum, p) => sum + p.age, 0) / total) : 0;

    const now = new Date();
    const thisMonth = patients.filter(p => {
        const d = new Date(`${p.admissionDate}T00:00:00`);
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statDoctors').textContent = doctors;
    document.getElementById('statAvgAge').textContent = total ? avgAge : '-';
    document.getElementById('statMonth').textContent = thisMonth;
}

function renderRecent(patients) {
    const body = document.getElementById('recentBody');
    const recent = [...patients]
        .sort((a, b) => b.admissionDate.localeCompare(a.admissionDate) || b.patientId - a.patientId)
        .slice(0, 5);

    if (!recent.length) {
        body.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No patients yet. Add one from the Patients page.</td></tr>';
        return;
    }

    body.innerHTML = recent.map(p => `
        <tr>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
        </tr>`).join('');
}