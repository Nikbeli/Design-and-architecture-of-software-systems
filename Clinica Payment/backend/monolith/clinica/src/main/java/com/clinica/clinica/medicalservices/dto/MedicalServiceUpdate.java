package com.clinica.clinica.medicalservices.dto;

import com.clinica.clinica.medicalservices.entity.Category;

public record MedicalServiceUpdate(String name, String description, double price, Category category,
        String imageUrl) {
}
