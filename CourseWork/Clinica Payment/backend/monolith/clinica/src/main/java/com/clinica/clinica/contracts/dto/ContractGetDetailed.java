package com.clinica.clinica.contracts.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.clinica.clinica.medicalservices.dto.MedicalServiceGet;

public record ContractGetDetailed(Long id, Long patient, Long employee, Long doctor,
    List<MedicalServiceGet> medicalServices,  // полный список объектов услуг
    LocalDateTime createdAt, double totalAmount, String status) {}
