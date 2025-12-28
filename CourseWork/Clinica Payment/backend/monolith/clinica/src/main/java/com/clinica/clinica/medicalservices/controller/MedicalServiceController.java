package com.clinica.clinica.medicalservices.controller;

import lombok.RequiredArgsConstructor;

import java.math.BigDecimal;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.medicalservices.dto.*;
import com.clinica.clinica.medicalservices.service.MedicalServiceService;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1")
public class MedicalServiceController {

    private final MedicalServiceService medicalServiceService;

    @PostMapping(value = "/admin/medical_service", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Void> createMedicalService(@RequestPart("info") MedicalServiceCreate medicalServiceCreate, @RequestPart(value = "image", required = false) MultipartFile image) {
        medicalServiceService.createMedicalService(medicalServiceCreate, image);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/medical_services")
    public Page<MedicalServiceGet> getAllMedicalService(@RequestParam(value = "search", required = false) String search, 
        @RequestParam(value = "minPrice", required = false) BigDecimal minPrice,
        @RequestParam(value = "maxPrice", required = false) BigDecimal maxPrice,
        Pageable pageable) {
        return medicalServiceService.getAllMedicalService(search, minPrice, maxPrice, pageable);
    }

    @GetMapping("/medical_service/{id}")
    public MedicalServiceGet getMedicalService(@PathVariable long id) {
        return medicalServiceService.getById(id);
    }

    @PutMapping(value = "/admin/medical_service/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MedicalServiceGet> updateMedicalService(@PathVariable Long id,
            @RequestPart("info") MedicalServiceUpdate medicalServiceUpdate,
            @RequestPart(value = "image", required = false) MultipartFile image) {
        MedicalServiceGet updated = medicalServiceService.updateMedicalService(id, medicalServiceUpdate, image);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/admin/medical_service/{id}")
    public ResponseEntity<Void> deleteMedicalService(@PathVariable int id) {
        medicalServiceService.deleteMedicalService(id);
        return ResponseEntity.noContent().build();
    }
}
