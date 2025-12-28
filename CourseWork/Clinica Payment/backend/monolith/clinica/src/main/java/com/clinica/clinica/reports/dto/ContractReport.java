package com.clinica.clinica.reports.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record ContractReport(Long id, Long patientId, String patientFullName, LocalDate dateBirth, String residenceCity, 
    String patientPhoneNumber, String patientEmail, String passportNumber, LocalDate passportDate, Long employeeId, String employeeFullName, Long doctorId, 
    String doctorFullName, LocalDateTime createdAt, double totalAmount, String status, List<MedicalServiceReport> medicalServices) {

}
