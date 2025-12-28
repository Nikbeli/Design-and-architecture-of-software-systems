package com.clinica.clinica.payments.repository;

import java.util.Collection;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.clinica.clinica.payments.entity.Payment;
import com.clinica.clinica.payments.entity.PaymentStatus;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long>, JpaSpecificationExecutor<Payment> {
    Page<Payment> findAllByStatusAndContract_Patient_Id(PaymentStatus status, Long patientId, Pageable pageable);

    Page<Payment> findAllByStatusInAndContract_Patient_Id(Collection<PaymentStatus> statuses, Long patientId, Pageable pageable);
}