package com.clinica.clinica.reports.dto;

import java.time.LocalDate;

import com.clinica.clinica.users.entity.Gender;

public record MedicalAgreement(String patientFullName, LocalDate dateBirth, String email, String phoneNumber,
    String residenceCity, String passportNumber, LocalDate passportDate, Gender gender) {}
