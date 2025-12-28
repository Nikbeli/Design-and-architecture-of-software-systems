package com.clinica.clinica.payments.controller;

import java.io.IOException;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.payments.dto.*;
import com.clinica.clinica.payments.service.PaymentService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1")
public class PaymentController {
    private final PaymentService paymentService;

    @PostMapping("/payment")
    public ResponseEntity<Void> createPayment(@RequestBody PaymentCreate paymentCreate) {
        paymentService.createPayment(paymentCreate);
        return ResponseEntity.ok().build();
    }

    @PostMapping(value = "/payment/{id}/confirm", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PaymentGet> confirm(@PathVariable Long id, @RequestParam("file") MultipartFile file)
            throws IOException {
        paymentService.confirmPayment(id, file);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/payment/{id}/reject")
    public ResponseEntity<PaymentGet> reject(@PathVariable Long id) {
        paymentService.rejectPayment(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/payments/current")
    public Page<PaymentGet> getCurrentPayments(@RequestParam Long patientId, Pageable pageable) {
        return paymentService.getCurrentPayments(patientId, pageable);
    }

    @GetMapping("/payments/history")
    public Page<PaymentGet> getHistoryPayments(@RequestParam Long patientId, Pageable pageable) {
        return paymentService.getHistoryPayments(patientId, pageable);
    }

    @GetMapping("/payments")
    public Page<PaymentGet> getAllPayment(@RequestParam(value = "search", required = false) String search,
            Pageable pageable) {
        return paymentService.getAllPayment(search, pageable);
    }

    @GetMapping("/payment/{id}")
    public PaymentGet getPayment(@PathVariable long id) {
        return paymentService.getById(id);
    }

    @DeleteMapping("/payment/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable int id) {
        paymentService.deletePayment(id);
        return ResponseEntity.noContent().build();
    }
}
