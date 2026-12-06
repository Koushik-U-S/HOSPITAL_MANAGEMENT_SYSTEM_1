package com.hospital.service;

import com.hospital.dto.PatientDTO;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface PatientService {

    PatientDTO create(PatientDTO dto);

    List<PatientDTO> getAll();

    PatientDTO getById(Integer patientId);

    PatientDTO update(Integer patientId, PatientDTO dto);

    void delete(Integer patientId);

    List<PatientDTO> findByAdmissionDates(LocalDate start, LocalDate end);

    List<PatientDTO> findByAilment(String ailment);

    List<PatientDTO> findByDoctor(String doctorName);

    Map<String, Long> countPatientsByDoctor();
}
