package com.hospital.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "patients")
@Getter
@Setter
@NoArgsConstructor
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PatientID")
    private Integer patientId;

    @Column(name = "PatientName", nullable = false, length = 100)
    private String patientName;

    @Column(name = "Age", nullable = false)
    private Integer age;

    @Column(name = "Gender", nullable = false, length = 10)
    private String gender;

    @Column(name = "AdmissionDate", nullable = false)
    private LocalDate admissionDate;

    @Column(name = "Ailment", nullable = false, length = 255)
    private String ailment;

    @Column(name = "AssignedDoctor", nullable = false, length = 100)
    private String assignedDoctor;
}
