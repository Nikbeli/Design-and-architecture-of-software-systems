package com.clinica.clinica.medicalservices.dto;

import com.clinica.clinica.medicalservices.entity.Category;

public record MedicalServiceGet(long id, String name, String description, double price, Category category,
    String imageUrl) {}
