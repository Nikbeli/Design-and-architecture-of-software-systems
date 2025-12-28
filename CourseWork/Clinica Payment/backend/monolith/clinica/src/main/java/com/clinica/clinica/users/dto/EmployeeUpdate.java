package com.clinica.clinica.users.dto;

import java.time.LocalDate;

import com.clinica.clinica.users.entity.Gender;
import com.clinica.clinica.users.entity.MedicalPosition;
import com.clinica.clinica.users.entity.Role;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PastOrPresent;

public record EmployeeUpdate (Long id,
    @Email(regexp = ".+@.+\\..+", message = "Invalid email format")  
    String email,
    @NotBlank(message = "Password cannot be empty")
    String password, 
    String fullName, String phoneNumber, Gender gender, Role role,
    @PastOrPresent(message = "Birth date must not be in the future")
    LocalDate birthDate, 
    String residenceCity, Integer workExperience,
    MedicalPosition medicalPosition) {}
