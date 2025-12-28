package com.clinica.clinica.users.dto;

import java.time.LocalDate;

import com.clinica.clinica.users.entity.Gender;

public record UserResponseProfile(Long id, String email, String password, Gender gender, 
    String fullName, String phoneNumber, String role, LocalDate birthDate, String passportNumber, 
    LocalDate passportDate, String residenceCity) {}
