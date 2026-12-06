const FIELDS = [
    'patientName',
    'age',
    'gender',
    'admissionDate',
    'ailment',
    'assignedDoctor'
];

let patientModal;
let confirmModal;
let resultModal;

let allPatients = [];

let confirmationResolve = null;
let confirmationChoice = false;

let pendingDeleteId = null;
let pendingDeleteName = '';

let actionInProgress = false;


document.addEventListener('DOMContentLoaded', () => {

    patientModal = new bootstrap.Modal(
        document.getElementById('patientModal')
    );

    confirmModal = new bootstrap.Modal(
        document.getElementById('confirmModal')
    );

    resultModal = new bootstrap.Modal(
        document.getElementById('resultModal')
    );


    document.getElementById('addBtn')
        .addEventListener('click', openAddModal);

    document.getElementById('refreshBtn')
        .addEventListener('click', loadPatients);

    document.getElementById('searchInput')
        .addEventListener('input', renderFiltered);

    document.getElementById('patientForm')
        .addEventListener('submit', savePatient);

    document.getElementById('patientTableBody')
        .addEventListener('click', handleTableClick);


    // Confirmation YES button
    document.getElementById('confirmYesBtn')
        .addEventListener('click', () => {

            confirmationChoice = true;

            confirmModal.hide();

        });


    // Resolve confirmation after modal closes
    document.getElementById('confirmModal')
        .addEventListener('hidden.bs.modal', () => {

            if (confirmationResolve) {

                confirmationResolve(confirmationChoice);

                confirmationResolve = null;

            }

        });


    loadPatients();

});


/* =====================================
   CONFIRMATION POPUP
===================================== */

function askConfirmation(title, message, buttonText, buttonClass) {

    document.getElementById('confirmTitle').textContent = title;

    document.getElementById('confirmMessage').textContent = message;

    const yesButton = document.getElementById('confirmYesBtn');

    yesButton.textContent = buttonText;

    yesButton.className = `btn px-4 ${buttonClass}`;

    yesButton.disabled = false;

    confirmationChoice = false;

    return new Promise(resolve => {

        confirmationResolve = resolve;

        confirmModal.show();

    });

}


/* =====================================
   SUCCESS / ERROR POPUP
===================================== */

function showResult(type, title, message) {

    const isSuccess = type === 'success';

    const icon = document.getElementById('resultIcon');

    icon.className =
        `d-inline-flex align-items-center justify-content-center
         rounded-circle fs-2 fw-bold mb-3 ${
            isSuccess
                ? 'bg-success-subtle text-success'
                : 'bg-danger-subtle text-danger'
        }`;

    icon.style.width = '75px';

    icon.style.height = '75px';

    icon.textContent = isSuccess ? '✓' : '✕';


    document.getElementById('resultTitle').textContent = title;

    document.getElementById('resultMessage').textContent = message;


    const okBtn = document.getElementById('resultOkBtn');

    okBtn.className =
        `btn px-5 ${isSuccess ? 'btn-success' : 'btn-danger'}`;


    resultModal.show();

}


/* =====================================
   WAIT FOR MODAL TO CLOSE
===================================== */

function hideModalAndWait(modal, modalElement) {

    return new Promise(resolve => {

        modalElement.addEventListener(
            'hidden.bs.modal',
            resolve,
            { once: true }
        );

        modal.hide();

    });

}


/* =====================================
   LOAD PATIENTS
===================================== */

async function loadPatients() {

    try {

        allPatients = await apiRequest('');

        renderFiltered();

        return true;

    } catch (err) {

        showAlert(err.message, 'danger');

        return false;

    }

}


/* =====================================
   SEARCH AND DISPLAY
===================================== */

function renderFiltered() {

    const keyword = document.getElementById('searchInput')
        .value.trim().toLowerCase();

    const matches = keyword

        ? allPatients.filter(p =>

            [
                p.patientName,
                p.ailment,
                p.assignedDoctor,
                p.gender

            ].some(field =>
                String(field).toLowerCase().includes(keyword)
            ))

        : allPatients;


    document.getElementById('viewLabel').textContent =
        `All patients (${matches.length} of ${allPatients.length})`;

    renderRows(matches);

}


function renderRows(patients) {

    const body = document.getElementById('patientTableBody');

    if (!patients.length) {

        body.innerHTML =
            '<tr><td colspan="8" class="text-center text-muted py-4">No records found</td></tr>';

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

            <td class="text-center text-nowrap">

                <button class="btn btn-sm btn-outline-primary me-1"
                        data-action="edit"
                        data-id="${escapeHtml(p.patientId)}">

                    Edit

                </button>


                <button class="btn btn-sm btn-outline-danger"
                        data-action="delete"
                        data-id="${escapeHtml(p.patientId)}"
                        data-name="${escapeHtml(p.patientName)}">

                    Delete

                </button>

            </td>

        </tr>

    `).join('');

}


/* =====================================
   TABLE ACTIONS
===================================== */

function handleTableClick(event) {

    const button = event.target.closest('button[data-action]');

    if (!button) return;

    const { action, id, name } = button.dataset;

    if (action === 'edit') {

        openEditModal(id);

    }

    if (action === 'delete') {

        openDeleteModal(id, name);

    }

}


/* =====================================
   ADD PATIENT
===================================== */

function openAddModal() {

    document.getElementById('patientForm').reset();

    document.getElementById('patientId').value = '';

    document.getElementById('patientModalTitle').textContent =
        'Add Patient';

    showFieldErrors({});

    patientModal.show();

}


/* =====================================
   EDIT PATIENT
===================================== */

async function openEditModal(id) {

    try {

        const patient = await apiRequest(`/${id}`);

        document.getElementById('patientForm').reset();

        document.getElementById('patientId').value =
            patient.patientId;

        document.getElementById('patientName').value =
            patient.patientName;

        document.getElementById('age').value =
            patient.age;

        document.getElementById('gender').value =
            patient.gender;

        document.getElementById('admissionDate').value =
            patient.admissionDate;

        document.getElementById('ailment').value =
            patient.ailment;

        document.getElementById('assignedDoctor').value =
            patient.assignedDoctor;

        document.getElementById('patientModalTitle').textContent =
            'Edit Patient';

        showFieldErrors({});

        patientModal.show();

    } catch (err) {

        showAlert(err.message, 'danger');

    }

}


/* =====================================
   FORM VALIDATION
===================================== */

function val(id) {

    return document.getElementById(id).value.trim();

}


function validatePatientForm() {

    const errors = {};

    const name = val('patientName');

    if (!name) {

        errors.patientName = 'Patient name is required.';

    } else if (name.length > 100) {

        errors.patientName =
            'Patient name must be at most 100 characters.';

    }


    const age = val('age');

    if (age === '') {

        errors.age = 'Age is required.';

    } else if (

        !Number.isInteger(Number(age)) ||
        Number(age) < 0 ||
        Number(age) > 120

    ) {

        errors.age =
            'Age must be a whole number between 0 and 120.';

    }


    if (!val('gender')) {

        errors.gender = 'Select a gender.';

    }


    if (!val('admissionDate')) {

        errors.admissionDate =
            'Admission date is required.';

    }


    const ailment = val('ailment');

    if (!ailment) {

        errors.ailment = 'Ailment is required.';

    } else if (ailment.length > 255) {

        errors.ailment =
            'Ailment must be at most 255 characters.';

    }


    const doctor = val('assignedDoctor');

    if (!doctor) {

        errors.assignedDoctor =
            'Assigned doctor is required.';

    } else if (doctor.length > 100) {

        errors.assignedDoctor =
            'Assigned doctor must be at most 100 characters.';

    }


    return errors;

}


function showFieldErrors(errors) {

    FIELDS.forEach(field => {

        const input = document.getElementById(field);

        const feedback = input.nextElementSibling;

        const message = errors[field] || '';

        input.classList.toggle(
            'is-invalid',
            Boolean(message)
        );

        if (feedback) {

            feedback.textContent = message;

        }

    });

}


/* =====================================
   ADD / UPDATE PATIENT
===================================== */

async function savePatient(event) {

    event.preventDefault();

    if (actionInProgress) return;

    const errors = validatePatientForm();

    showFieldErrors(errors);

    if (Object.keys(errors).length) return;


    const id = document.getElementById('patientId').value;

    const name = val('patientName');

    const payload = {

        patientName: name,

        age: Number(val('age')),

        gender: val('gender'),

        admissionDate: val('admissionDate'),

        ailment: val('ailment'),

        assignedDoctor: val('assignedDoctor')

    };


    const isUpdate = Boolean(id);

    actionInProgress = true;

    const saveBtn = document.getElementById('saveBtn');

    saveBtn.disabled = true;


    try {

        // Close Add/Edit modal
        const patientModalElement =
            document.getElementById('patientModal');

        await hideModalAndWait(
            patientModal,
            patientModalElement
        );


        // Ask confirmation
        const confirmed = await askConfirmation(

            isUpdate ? 'Confirm Update' : 'Confirm Add',

            isUpdate
                ? 'Do you want to update this patient\'s details?'
                : 'Do you want to add this patient?',

            isUpdate ? 'Yes, Update' : 'Yes, Add',

            'btn-primary'

        );


        // If user clicks Cancel
        if (!confirmed) {

            patientModal.show();

            return;

        }


        // Execute API request
        await apiRequest(id ? `/${id}` : '', {

            method: isUpdate ? 'PUT' : 'POST',

            body: JSON.stringify(payload)

        });


        // Refresh table
        await loadPatients();


        // Success popup
        showResult(

            'success',

            isUpdate
                ? 'Patient Updated Successfully!'
                : 'Patient Added Successfully!',

            isUpdate
                ? `"${name}" patient details have been updated successfully.`
                : `"${name}" has been added to the hospital records.`

        );


    } catch (err) {

        // Error popup
        showResult(

            'danger',

            isUpdate ? 'Update Failed!' : 'Add Failed!',

            err.message

        );

    } finally {

        saveBtn.disabled = false;

        actionInProgress = false;

    }

}


/* =====================================
   DELETE PATIENT
===================================== */

async function openDeleteModal(id, name) {

    if (actionInProgress) return;

    pendingDeleteId = id;

    pendingDeleteName = name;

    actionInProgress = true;

    try {

        // Ask delete confirmation
        const confirmed = await askConfirmation(

            'Confirm Delete',

            `Do you want to delete "${name}"? This action cannot be undone.`,

            'Yes, Delete',

            'btn-danger'

        );


        // Cancel operation
        if (!confirmed) {

            pendingDeleteId = null;

            pendingDeleteName = '';

            return;

        }


        // Execute DELETE request
        await apiRequest(`/${id}`, {

            method: 'DELETE'

        });


        // Clear pending values
        pendingDeleteId = null;

        pendingDeleteName = '';


        // Refresh patient list
        await loadPatients();


        // Success popup
        showResult(

            'success',

            'Patient Deleted Successfully!',

            `"${name}" has been removed from the hospital records.`

        );


    } catch (err) {

        showResult(

            'danger',

            'Delete Failed!',

            err.message

        );

    } finally {

        pendingDeleteId = null;

        pendingDeleteName = '';

        actionInProgress = false;

    }

}