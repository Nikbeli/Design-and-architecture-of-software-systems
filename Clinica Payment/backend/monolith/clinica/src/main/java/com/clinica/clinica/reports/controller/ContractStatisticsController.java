package com.clinica.clinica.reports.controller;

import java.time.LocalDate;
import java.util.List;

import com.clinica.clinica.reports.dto.ContractStatisticsResponse;
import com.clinica.clinica.reports.dto.DoctorContractCount;
import com.clinica.clinica.reports.dto.StatusFunnelResponse;
import com.clinica.clinica.reports.service.ContractStatisticsService;
import lombok.RequiredArgsConstructor;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/v1/report")
@RequiredArgsConstructor
public class ContractStatisticsController {
    private final ContractStatisticsService contractStatisticsService;

    private final ContractStatisticsService statisticsService;

    @GetMapping("/statistics")
    public ResponseEntity<ContractStatisticsResponse> getStatistics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        ContractStatisticsResponse response = contractStatisticsService.getStatistics(from, to);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/funnel")
    public ResponseEntity<StatusFunnelResponse> getFunnel(@RequestParam LocalDate from, @RequestParam LocalDate to) {
        return ResponseEntity.ok(statisticsService.getStatusFunnel(from, to));
    }

    @GetMapping("/by-doctor")
    public ResponseEntity<List<DoctorContractCount>> getContractsByDoctor(@RequestParam LocalDate from,
            @RequestParam LocalDate to) {
        return ResponseEntity
                .ok(statisticsService.countContractsByDoctor(from.atStartOfDay(), to.plusDays(1).atStartOfDay()));
    }
}
