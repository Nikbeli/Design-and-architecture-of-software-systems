package com.clinica.clinica.medicalservices.entity;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "medical_services")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class MedicalService {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "medical_service_seq")
    @SequenceGenerator(name = "medical_service_seq", sequenceName = "seq_medical_service", allocationSize = 1)
    // @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(name = "name", nullable = false)
    // unique
    private String name;

    @Column(name = "description", nullable = false)
    private String description;

    @Column(name = "price", nullable = false)
    private double price;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Category category;

    @Column(nullable = true)
    private String imageUrl;
}
