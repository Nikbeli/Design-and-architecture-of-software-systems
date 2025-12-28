package com.clinica.clinica.users.dto;

import java.time.LocalDate;

import com.clinica.clinica.users.entity.Gender;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PastOrPresent;

public record UserCreate( 
    @Email(regexp = ".+@.+\\..+", message = "Invalid email format") 
    String email, 
    @NotBlank(message = "Password cannot be empty")
    String password,
    Gender gender, String fullName, String phoneNumber,
    @PastOrPresent(message = "Birth date must not be in the future")
    LocalDate birthDate,
    String residenceCity, String passportNumber, 
    @PastOrPresent(message = "Passport date must not be in the future")
    LocalDate passportDate) {}
