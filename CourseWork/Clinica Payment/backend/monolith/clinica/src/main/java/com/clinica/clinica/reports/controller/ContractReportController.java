package com.clinica.clinica.reports.controller;

import com.clinica.clinica.reports.service.ContractReportService;
import freemarker.template.TemplateException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/v1/report")
@RequiredArgsConstructor
public class ContractReportController {
     private final ContractReportService contractReportService;

    @GetMapping("/contracts/{contractId}/pdf")
    public ResponseEntity<byte[]> getContractPdf(@PathVariable Long contractId) {
        try {
            byte[] pdfBytes = contractReportService.generateContractPdf(contractId);

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=contract_" + contractId + ".pdf")
                    .contentType(MediaType.APPLICATION_PDF)
                    .body(pdfBytes);

        } catch (IOException | TemplateException e) {
            return ResponseEntity
                    .internalServerError()
                    .body(("Ошибка при генерации PDF: " + e.getMessage()).getBytes());
        }
    }

    @GetMapping("/medicalAgreement/{userId}/pdf")
    public ResponseEntity<byte[]> getMedicalAgreementPdf(@PathVariable Long userId) {
        try {
            byte[] pdfBytes = contractReportService.generateMedicalAgreement(userId);

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=contract_" + userId + ".pdf")
                    .contentType(MediaType.APPLICATION_PDF)
                    .body(pdfBytes);

        } catch (IOException | TemplateException e) {
            return ResponseEntity
                    .internalServerError()
                    .body(("Ошибка при генерации PDF: " + e.getMessage()).getBytes());
        }
    }
}
