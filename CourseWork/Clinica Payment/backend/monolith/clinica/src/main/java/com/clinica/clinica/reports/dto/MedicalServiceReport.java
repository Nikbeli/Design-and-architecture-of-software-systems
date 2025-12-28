package com.clinica.clinica.reports.dto;

public record MedicalServiceReport(long id, String name, String description,
    double price, String category) {}
