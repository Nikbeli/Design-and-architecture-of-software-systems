package com.clinica.clinica.medicalservices.dto;

import com.clinica.clinica.medicalservices.entity.Category;

public record MedicalServiceCreate(String name, String description, double price, Category category, String imageUrl) {}

