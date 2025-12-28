package com.clinica.clinica.contracts.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ContractGet(Long id, Long patient, Long employee, Long doctor,
    List<Long> medicalServiceIds, LocalDateTime createdAt, double totalAmount, String status) {}
