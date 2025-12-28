package com.clinica.clinica.payments.dao;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.payments.dto.*;
import com.clinica.clinica.payments.entity.*;
import com.clinica.clinica.payments.mapper.PaymentMapper;
import com.clinica.clinica.payments.repository.PaymentRepository;
import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.contracts.entity.ContractStatus;
import com.clinica.clinica.contracts.repository.ContractRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentDao {
    private final PaymentRepository paymentRepository;
    private final PaymentMapper paymentMapper;
    private final ContractRepository contractRepository;

    public PaymentCreate createPayment(PaymentCreate paymentCreate) {
        Payment payment = paymentMapper.toPayment(paymentCreate);

        payment.setPaidAt(LocalDateTime.now());
        payment.setStatus(PaymentStatus.Pending);

        // Получаем договор по ID
        Long contractId = paymentCreate.contract();
        System.out.println("Получен contractId: " + contractId);
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("Contract not found with id " + contractId));

        System.out.println("Сломали");
        // Вычисляем сумму всех услуг договора
        double totalAmount = contract.getTotalAmount();

        // Устанавливаем сумму и связь
        payment.setAmount(totalAmount);
        payment.setContract(contract);

        // Сохраняем платёж
        paymentRepository.save(payment);

        return paymentCreate;
    }

    public PaymentGet confirmPayment(Long id, MultipartFile file) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Платеж не найден"));

        // Генерация уникального имени файла
        String uuidShort = UUID.randomUUID().toString().substring(0, 4);
        long timestamp = System.currentTimeMillis();
        String originalFilename = file.getOriginalFilename();
        String filename = "payment_" + id + "_" + uuidShort + "_" + timestamp + "_" + originalFilename;

        Path uploadPath = Paths.get("uploads/payment_receipts");

        try {
            // Создание директории при необходимости
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Полный путь к файлу
            Path filePath = uploadPath.resolve(filename);

            // Сохраняем файл
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Сохраняем относительный путь в БД (для использования в URL)
            String relativePath = "/payment_receipts/" + filename;
            payment.setReceiptFilePath(relativePath);
        } catch (IOException e) {
            throw new RuntimeException("Не удалось сохранить файл", e);
        }

        // Обновляем статус платежа
        payment.setStatus(PaymentStatus.Confirmed);

        // Обновляем статус связанного договора
        Contract contract = contractRepository.findById(payment.getContract().getId())
                .orElseThrow(() -> new RuntimeException("Контракт не найден"));
        contract.setStatus(ContractStatus.Accept);
        contractRepository.save(contract);

        return paymentMapper.fromPayment(paymentRepository.save(payment));
    }

    public PaymentGet rejectPayment(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Платеж не найден"));

        payment.setStatus(PaymentStatus.Rejected);

        // Обновляем статус связанного договора
        Contract contract = contractRepository.findById(payment.getContract().getId())
                .orElseThrow(() -> new RuntimeException("Контракт не найден"));
        contract.setStatus(ContractStatus.Rejected);

        return paymentMapper.fromPayment(paymentRepository.save(payment));
    }

    public Page<PaymentGet> getCurrentPayments(Long patientId, Pageable pageable) {
        Page<Payment> page = paymentRepository.findAllByStatusAndContract_Patient_Id(PaymentStatus.Pending, patientId,
                pageable);
        return page.map(paymentMapper::fromPayment);
    }

    public Page<PaymentGet> getHistoryPayments(Long patientId, Pageable pageable) {
        List<PaymentStatus> historyStatuses = List.of(PaymentStatus.Confirmed, PaymentStatus.Rejected);
        Page<Payment> page = paymentRepository.findAllByStatusInAndContract_Patient_Id(historyStatuses, patientId,
                pageable);
        return page.map(paymentMapper::fromPayment);
    }

    public Page<PaymentGet> getAllPayment(String status, Pageable pageable) {
        Specification<Payment> spec = Specification.where(null);

        if (status != null && !status.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(cb.lower(root.get("status")), status.toLowerCase()));
        }

        Page<Payment> page = paymentRepository.findAll(spec, pageable);
        return page.map(paymentMapper::fromPayment);
    }

    public PaymentGet getPaymentById(long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id " + id));
        return paymentMapper.fromPayment(payment);
    }

    public void deletePayment(long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id " + id));
        paymentRepository.delete(payment);
    }
}
