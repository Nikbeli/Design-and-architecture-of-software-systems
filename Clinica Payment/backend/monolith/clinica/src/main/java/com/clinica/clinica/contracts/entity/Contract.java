package com.clinica.clinica.contracts.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.clinica.clinica.medicalservices.entity.MedicalService;
import com.clinica.clinica.payments.entity.Payment;
import com.clinica.clinica.users.entity.User;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "contracts")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Contract {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private User patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id")
    private User employee;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id")
    private User doctor;

    private LocalDateTime createdAt;

    private double totalAmount;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ContractStatus status;

    @ManyToMany
    @JoinTable(name = "contract_medical_services", joinColumns = @JoinColumn(name = "contract_id"), inverseJoinColumns = @JoinColumn(name = "medical_service_id"))
    private List<MedicalService> medicalServices = new ArrayList<>();

    @OneToOne(mappedBy = "contract", cascade = CascadeType.ALL)
    private Payment payment;
}