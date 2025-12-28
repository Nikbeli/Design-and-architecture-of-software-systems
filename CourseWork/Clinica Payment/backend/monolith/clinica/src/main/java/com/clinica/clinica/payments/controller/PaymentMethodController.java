package com.clinica.clinica.payments.controller;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clinica.clinica.payments.entity.PaymentMethod;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1")
public class PaymentMethodController {
    @GetMapping("/paymentMethods")
    public ResponseEntity<List<String>> getCategories() {
        List<String> paymentMethod = Arrays.stream(PaymentMethod.values())
                .map(Enum::name)
                .collect(Collectors.toList());
        return ResponseEntity.ok(paymentMethod);
    }  
}
