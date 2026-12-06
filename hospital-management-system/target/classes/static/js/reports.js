document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('admissionForm').addEventListener('submit', runAdmissionReport);
    document.getElementById('ailmentForm').addEventListener('submit', runAilmentReport);
    document.getElementById('doctorForm').addEventListener('submit', runDoctorReport);

    // Opened from the Patients per Doctor page: run the doctor report straight away.
    const doctorFromLink = new URLSearchParams(window.location.search).get('doctor');
    if (doctorFromLink) {
        document.getElementById('doctorInput').value = doctorFromLink;
        runDoctorReport();
    }
});

function setReportError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

async function runReport(path, label) {
    try {
        const patients = await apiRequest(path);
        renderResults(patients);
        document.getElementById('resultLabel').textContent = `${label}: ${patients.length} record(s)`;
    } catch (err) {
        showAlert(err.message, 'danger');
    }
}

function renderResults(patients) {
    const body = document.getElementById('resultBody');

    if (!patients.length) {
        body.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No matching records</td></tr>';
        return;
    }

    body.innerHTML = patients.map(p => `
        <tr>
            <td>${escapeHtml(p.patientId)}</td>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${escapeHtml(p.age)}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
        </tr>`).join('');
}

function runAdmissionReport(event) {
    if (event) event.preventDefault();
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;

    if (!start || !end) {
        setReportError('admissionError', 'Both start and end dates are required.');
        return;
    }
    if (start > end) {
        setReportError('admissionError', 'Start date must be on or before end date.');
        return;
    }

    setReportError('admissionError', '');
    const params = new URLSearchParams({ start, end });
    runReport(`/reports/admissions?${params}`, `Admissions ${start} to ${end}`);
}

function runAilmentReport(event) {
    if (event) event.preventDefault();
    const ailment = document.getElementById('ailmentInput').value.trim();

    if (!ailment) {
        setReportError('ailmentError', 'Enter an ailment keyword.');
        return;
    }

    setReportError('ailmentError', '');
    const params = new URLSearchParams({ ailment });
    runReport(`/reports/ailment?${params}`, `Ailment contains "${ailment}"`);
}

function runDoctorReport(event) {
    if (event) event.preventDefault();
    const doctor = document.getElementById('doctorInput').value.trim();

    if (!doctor) {
        setReportError('doctorError', 'Enter a doctor name.');
        return;
    }

    setReportError('doctorError', '');
    const params = new URLSearchParams({ doctor });
    runReport(`/reports/doctor?${params}`, `Patients of ${doctor}`);
}