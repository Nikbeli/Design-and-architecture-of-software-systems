package com.clinica.clinica.users.entity;

import java.time.LocalDate;

import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "user_seq")
    @SequenceGenerator(name = "user_seq", sequenceName = "seq_user", allocationSize = 1)
    private long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    @Size(min = 8)
    private String password;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Role role;

    @Column(nullable = true)
    private String fullName;

    @Column(nullable = true)
    @Size(min = 11, max = 12)
    private String phoneNumber;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Column(nullable = false)
    private LocalDate birthDate;

    @Column(nullable = true)
    @Size(min = 11, max = 11)
    private String passportNumber;

    @Column(nullable = true)
    private LocalDate passportDate;

    @Column(nullable = true)
    private String residenceCity;

    @Column(nullable = true)
    private Integer workExperience;

    @Column(nullable = true)
    @Enumerated(EnumType.STRING)
    private MedicalPosition medicalPosition;
}
