package com.clinica.clinica.contracts.dao;

import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.clinica.clinica.contracts.dto.*;
import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.contracts.entity.ContractStatus;
import com.clinica.clinica.contracts.mapper.ContractMapper;
import com.clinica.clinica.contracts.repository.ContractRepository;
import com.clinica.clinica.medicalservices.entity.MedicalService;
import com.clinica.clinica.medicalservices.repository.MedicalServiceRepository;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.users.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class ContractDao {
    private final ContractRepository contractRepository;
    private final ContractMapper contractMapper;
    private final MedicalServiceRepository medicalServiceRepository;
    private final UserRepository userRepository;

    public ContractCreate createContract(ContractCreate contractCreate) {
        Contract contract = contractMapper.toContract(contractCreate);

        contract.setCreatedAt(LocalDateTime.now());
        contract.setStatus(ContractStatus.Pending);
        
        // Получаем список услуг
        List<MedicalService> services = medicalServiceRepository.findAllById(contractCreate.medicalServiceIds());
        contract.setMedicalServices(services);

        // Вычисляем сумму
        double totalPrice = services.stream()
                .mapToDouble(MedicalService::getPrice)
                .sum();

        contract.setTotalAmount(totalPrice);

        contractRepository.save(contract);
        return contractCreate;
    }

    public Page<ContractGet> getAllContract(Long userId, String search, Pageable pageable) {
        Page<Contract> page = (search == null || search.isBlank())
                ? contractRepository.findAllByPatientId(userId, pageable)
                : contractRepository.findAllByPatientIdAndStatusLikeIgnoreCase(userId, search, pageable);
        return page.map(contractMapper::fromContract);
    }

    public ContractGetDetailed getContractById(long id) {
        Contract contract = contractRepository.findByIdWithMedicalServices(id)
                .orElseThrow(() -> new RuntimeException("Contract not found with id " + id));
        return contractMapper.toContractGetDetailed(contract);
    }

    public ContractGet updateContract(long id, ContractUpdate contractUpdate) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contract not found with id " + id));

        contract.setCreatedAt(LocalDateTime.now());
        
        Long employeeId = contractUpdate.employee();
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        contract.setEmployee(employee);

        Long doctorId = contractUpdate.doctor();
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        contract.setDoctor(doctor);

        if (contractUpdate.medicalServiceIds() != null && !contractUpdate.medicalServiceIds().isEmpty()) {
            List<MedicalService> services = medicalServiceRepository.findAllById(contractUpdate.medicalServiceIds());
            contract.setMedicalServices(services);

            double total = services.stream()
                    .mapToDouble(MedicalService::getPrice)
                    .sum();
            contract.setTotalAmount(total);
        }

        return contractMapper.fromContract(contractRepository.save(contract));
    }

    public void deleteContract(long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contract not found with id " + id));

        // Проверяем, что статус — REJECTED
        if (contract.getStatus() != ContractStatus.Rejected) {
            throw new RuntimeException("Only contracts with status 'REJECTED' can be deleted");
        }

        contractRepository.delete(contract);
    }
}
