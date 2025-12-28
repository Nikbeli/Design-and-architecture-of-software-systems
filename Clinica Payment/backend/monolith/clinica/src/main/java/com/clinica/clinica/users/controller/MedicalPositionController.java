package com.clinica.clinica.users.controller;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clinica.clinica.users.entity.MedicalPosition;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1")
public class MedicalPositionController {
    @GetMapping("/medical-position")
    public ResponseEntity<List<String>> getMedicalPosition() {
        List<String> medicalposition = Arrays.stream(MedicalPosition.values())
                .map(Enum::name)
                .collect(Collectors.toList());
        return ResponseEntity.ok(medicalposition);
    }   
}
