document.addEventListener('DOMContentLoaded', loadDoctors);

async function loadDoctors() {
    try {
        const summary = await apiRequest('/reports/summary');
        const entries = Object.entries(summary).sort((a, b) => b[1] - a[1]);
        const total = entries.reduce((sum, [, count]) => sum + count, 0);

        document.getElementById('totalPatients').textContent = total;
        document.getElementById('totalDoctors').textContent = entries.length;
        renderDoctors(entries, total);
    } catch (err) {
        showAlert(err.message, 'danger');
    }
}

function renderDoctors(entries, total) {
    const body = document.getElementById('doctorTableBody');

    if (!entries.length) {
        body.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No patients yet</td></tr>';
        return;
    }

    body.innerHTML = entries.map(([doctor, count]) => {
        const percent = total ? Math.round((count / total) * 100) : 0;
        return `
        <tr>
            <td>${escapeHtml(doctor)}</td>
            <td class="text-end">${escapeHtml(count)}</td>
            <td style="min-width: 180px;">
                <div class="progress" role="progressbar" aria-label="Share of patients" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" style="height: 10px;">
                    <div class="progress-bar" style="width: ${percent}%;"></div>
                </div>
                <small class="text-muted">${percent}%</small>
            </td>
            <td class="text-end">
                <a class="btn btn-sm btn-outline-primary" href="reports.html?doctor=${encodeURIComponent(doctor)}">View patients</a>
            </td>
        </tr>`;
    }).join('');
}