package com.clinica.clinica.contracts.dto;

import java.util.List;

public record ContractUpdate(Long employee, Long doctor,
    List<Long> medicalServiceIds) {}
