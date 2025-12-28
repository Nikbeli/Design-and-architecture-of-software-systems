package com.clinica.clinica.payments.dto;

import java.time.LocalDateTime;

import com.clinica.clinica.payments.entity.PaymentMethod;
import com.clinica.clinica.payments.entity.PaymentStatus;

public record PaymentGet(Long id,
    Long contract,
    PaymentMethod method,
    PaymentStatus status,
    double amount,
    String receiptFileName,
    LocalDateTime paidAt) {

}
