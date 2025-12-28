package com.clinica.clinica.reports.dto;

public record ContractStatisticsResponse(long totalContracts,
    long completedContracts, long pendingContracts, long rejectedContracts, double totalAmount) {

}
