package com.clinica.clinica.contracts.controller;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.clinica.clinica.contracts.dto.*;
import com.clinica.clinica.contracts.service.ContractService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1")
public class ContractController {
    private final ContractService contractService;

    @PostMapping("/contract")
    public ResponseEntity<Void> createContract(@RequestBody ContractCreate ContractCreate) {
        contractService.createContract(ContractCreate);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/contracts")
    public Page<ContractGet> getAllContract(@RequestParam(value = "userId") Long userId,
        @RequestParam(value = "search", required = false) String search, Pageable pageable) {
        return contractService.getAllContract(userId, search, pageable);
    }

    @GetMapping("/contract/{id}")
    public ContractGetDetailed getContract(@PathVariable long id) {
        return contractService.getById(id);
    }

    @PutMapping("/contract/{id}")
    public ResponseEntity<ContractGet> updateContract(@PathVariable Long id, @RequestBody ContractUpdate ContractUpdate) {
        ContractGet updated = contractService.updateContract(id, ContractUpdate);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/contract/{id}")
    public ResponseEntity<Void> deleteContract(@PathVariable int id) {
        contractService.deleteContract(id);
        return ResponseEntity.noContent().build();
    }
}
