package com.clinica.clinica.contracts.dto;

import java.util.List;

public record ContractCreate(Long patient,
    Long employee,
    Long doctor,
    List<Long> medicalServiceIds) {}
