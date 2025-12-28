package com.clinica.clinica.medicalservices.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.clinica.clinica.medicalservices.entity.MedicalService;

@Repository
public interface MedicalServiceRepository extends JpaRepository<MedicalService, Long>, JpaSpecificationExecutor<MedicalService> {
    Optional<MedicalService> findByName(String name);

    Page<MedicalService> findByNameContainingIgnoreCase(String name, Pageable pageable);
}
