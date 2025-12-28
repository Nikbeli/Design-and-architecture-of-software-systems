package com.clinica.clinica.reports.service;

import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.contracts.entity.ContractStatus;
import com.clinica.clinica.contracts.repository.ContractRepository;
import com.clinica.clinica.reports.dto.ContractStatisticsResponse;
import com.clinica.clinica.reports.dto.DoctorContractCount;
import com.clinica.clinica.reports.dto.StatusFunnelResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContractStatisticsService {

    private final ContractRepository contractRepository;

    public ContractStatisticsResponse getStatistics(LocalDate from, LocalDate to) {
        LocalDateTime fromDateTime = from.atStartOfDay();
        LocalDateTime toDateTime = to.plusDays(1).atStartOfDay();

        log.info("Фильтры по датам {fromDateTime}  -  {toDateTime}", fromDateTime, toDateTime);

        List<Contract> contracts = contractRepository.findByCreatedAtBetween(fromDateTime, toDateTime);

        long total = contracts.size();
        long completed = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Accept).count();
        long pending = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Pending).count();
        long rejected = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Rejected).count();

        log.info("Договора загружены и информация по ним тоже");

        double totalAmount = contracts.stream()
                .mapToDouble(Contract::getTotalAmount).sum();

        return new ContractStatisticsResponse(total, completed, pending, rejected, totalAmount);
    }

    public StatusFunnelResponse getStatusFunnel(LocalDate from, LocalDate to) {
        LocalDateTime start = from.atStartOfDay();
        LocalDateTime end = to.plusDays(1).atStartOfDay();

        log.info("Фильтры по датам {start}  -  {end}", start, end);

        List<Contract> contracts = contractRepository.findByCreatedAtBetween(start, end);

        long total = contracts.size();
        long pending = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Pending).count();
        long accepted = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Accept).count();
        long rejected = contracts.stream().filter(c -> c.getStatus() == ContractStatus.Rejected).count();

        log.info("Договора загружены и информация по ним тоже");

        return new StatusFunnelResponse(total, pending, accepted, rejected);
    }

    public List<DoctorContractCount> countContractsByDoctor(LocalDateTime from, LocalDateTime to) {
        return contractRepository.countContractsByDoctor(from, to);
    }
}
