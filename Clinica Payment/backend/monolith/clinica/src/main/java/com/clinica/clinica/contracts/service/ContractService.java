package com.clinica.clinica.contracts.service;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.clinica.clinica.contracts.dao.ContractDao;
import com.clinica.clinica.contracts.dto.*;

@Service
@RequiredArgsConstructor
public class ContractService {
    private final ContractDao contractDao;

    public ContractCreate createContract(ContractCreate contractCreate) {
        return contractDao.createContract(contractCreate);
    }

    public Page<ContractGet> getAllContract(Long userId, String search, Pageable pageable) {
        return contractDao.getAllContract(userId, search, pageable);
    }
    
    public ContractGetDetailed getById(long id) {
        return contractDao.getContractById(id);
    }

    public ContractGet updateContract(long id, ContractUpdate ContractUpdate) {
        return contractDao.updateContract(id, ContractUpdate);
    }

    public void deleteContract(int id) {
        contractDao.deleteContract(id);
    }
}
