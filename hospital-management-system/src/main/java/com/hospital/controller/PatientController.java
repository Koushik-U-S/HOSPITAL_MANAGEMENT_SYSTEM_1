package com.hospital.controller;

import com.hospital.dto.PatientDTO;
import com.hospital.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PatientDTO create(@Valid @RequestBody PatientDTO dto) {
        return patientService.create(dto);
    }

    @GetMapping
    public List<PatientDTO> getAll() {
        return patientService.getAll();
    }

    @GetMapping("/{patientId}")
    public PatientDTO getById(@PathVariable("patientId") Integer patientId) {
        return patientService.getById(patientId);
    }

    @PutMapping("/{patientId}")
    public PatientDTO update(@PathVariable("patientId") Integer patientId,
                             @Valid @RequestBody PatientDTO dto) {
        return patientService.update(patientId, dto);
    }

    @DeleteMapping("/{patientId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("patientId") Integer patientId) {
        patientService.delete(patientId);
    }

    @GetMapping("/reports/admissions")
    public List<PatientDTO> admissionsBetween(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return patientService.findByAdmissionDates(start, end);
    }

    @GetMapping("/reports/ailment")
    public List<PatientDTO> byAilment(@RequestParam("ailment") String ailment) {
        return patientService.findByAilment(ailment);
    }

    @GetMapping("/reports/doctor")
    public List<PatientDTO> byDoctor(@RequestParam("doctor") String doctor) {
        return patientService.findByDoctor(doctor);
    }

    @GetMapping("/reports/summary")
    public Map<String, Long> countByDoctor() {
        return patientService.countPatientsByDoctor();
    }
}
