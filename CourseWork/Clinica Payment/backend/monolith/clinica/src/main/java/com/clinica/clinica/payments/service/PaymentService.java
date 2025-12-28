package com.clinica.clinica.payments.service;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.payments.dao.PaymentDao;
import com.clinica.clinica.payments.dto.*;

@Service
@RequiredArgsConstructor
public class PaymentService {
    private final PaymentDao paymentDao;

    public PaymentCreate createPayment(PaymentCreate paymentCreate) {
        return paymentDao.createPayment(paymentCreate);
    }

    public PaymentGet confirmPayment(Long id, MultipartFile file) {
        return paymentDao.confirmPayment(id, file);
    }

    public PaymentGet rejectPayment(Long id) {
        return paymentDao.rejectPayment(id);
    }

    public Page<PaymentGet> getCurrentPayments(Long patientId, Pageable pageable) {
        return paymentDao.getCurrentPayments(patientId, pageable);
    }

    public Page<PaymentGet> getHistoryPayments(Long patientId, Pageable pageable)  {
        return paymentDao.getHistoryPayments(patientId, pageable);
    }

    public Page<PaymentGet> getAllPayment(String search, Pageable pageable) {
        return paymentDao.getAllPayment(search, pageable);
    }
    
    public PaymentGet getById(long id) {
        return paymentDao.getPaymentById(id);
    }

    public void deletePayment(long id) {
        paymentDao.deletePayment(id);
    }
}

