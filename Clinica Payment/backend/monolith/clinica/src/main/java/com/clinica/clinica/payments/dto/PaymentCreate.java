package com.clinica.clinica.payments.dto;

import com.clinica.clinica.payments.entity.PaymentMethod;

public record PaymentCreate(Long contract,
    PaymentMethod method) {}
