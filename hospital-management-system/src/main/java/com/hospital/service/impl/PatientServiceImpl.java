package com.hospital.service.impl;

import com.hospital.dto.PatientDTO;
import com.hospital.entity.Patient;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.repository.PatientRepository;
import com.hospital.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;

    @Override
    @Transactional
    public PatientDTO create(PatientDTO dto) {
        validateBusinessRules(dto);
        Patient saved = patientRepository.save(toEntity(dto, new Patient()));
        return toDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getAll() {
        return patientRepository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PatientDTO getById(Integer patientId) {
        return toDTO(findEntity(patientId));
    }

    @Override
    @Transactional
    public PatientDTO update(Integer patientId, PatientDTO dto) {
        validateBusinessRules(dto);
        Patient existing = findEntity(patientId);
        return toDTO(patientRepository.save(toEntity(dto, existing)));
    }

    @Override
    @Transactional
    public void delete(Integer patientId) {
        patientRepository.delete(findEntity(patientId));
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> findByAdmissionDates(LocalDate start, LocalDate end) {
        if (start == null || end == null) {
            throw new IllegalArgumentException("Both start and end dates are required");
        }
        if (start.isAfter(end)) {
            throw new IllegalArgumentException("Start date must be on or before end date");
        }
        return patientRepository.findByAdmissionDateBetween(start, end).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> findByAilment(String ailment) {
        String keyword = requireText("ailment", ailment);
        return patientRepository.findByAilmentContainingIgnoreCase(keyword).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> findByDoctor(String doctorName) {
        String doctor = requireText("doctor", doctorName);
        return patientRepository.findByAssignedDoctorIgnoreCase(doctor).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> countPatientsByDoctor() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (Object[] row : patientRepository.countPatientsByDoctor()) {
            counts.put((String) row[0], (Long) row[1]);
        }
        return counts;
    }

    private Patient findEntity(Integer patientId) {
        return patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + patientId));
    }

    private void validateBusinessRules(PatientDTO dto) {
        if (dto.getAge() == null || dto.getAge() < 0 || dto.getAge() > 120) {
            throw new IllegalArgumentException("Age must be between 0 and 120");
        }
        requireText("ailment", dto.getAilment());
        requireText("assigned doctor", dto.getAssignedDoctor());
    }

    private String requireText(String field, String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(field + " must not be empty");
        }
        return value.trim();
    }

    private Patient toEntity(PatientDTO dto, Patient patient) {
        patient.setPatientName(requireText("patient name", dto.getPatientName()));
        patient.setAge(dto.getAge());
        patient.setGender(requireText("gender", dto.getGender()));
        patient.setAdmissionDate(dto.getAdmissionDate());
        patient.setAilment(requireText("ailment", dto.getAilment()));
        patient.setAssignedDoctor(requireText("assigned doctor", dto.getAssignedDoctor()));
        return patient;
    }

    private PatientDTO toDTO(Patient patient) {
        PatientDTO dto = new PatientDTO();
        dto.setPatientId(patient.getPatientId());
        dto.setPatientName(patient.getPatientName());
        dto.setAge(patient.getAge());
        dto.setGender(patient.getGender());
        dto.setAdmissionDate(patient.getAdmissionDate());
        dto.setAilment(patient.getAilment());
        dto.setAssignedDoctor(patient.getAssignedDoctor());
        return dto;
    }
}
