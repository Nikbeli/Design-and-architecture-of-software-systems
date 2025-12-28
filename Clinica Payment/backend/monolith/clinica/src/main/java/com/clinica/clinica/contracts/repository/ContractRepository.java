package com.clinica.clinica.contracts.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.reports.dto.DoctorContractCount;

@Repository
public interface ContractRepository extends JpaRepository<Contract, Long> {
    // Найти все контракты по patient.id с постраничной разбивкой
    @Query("SELECT c FROM Contract c WHERE c.patient.id = :patientId")
    Page<Contract> findAllByPatientId(@Param("patientId") Long patientId, Pageable pageable);

    // Найти все контракты по patient.id и фильтру по статусу (частичное совпадение, без учета регистра)
    @Query("SELECT c FROM Contract c WHERE c.patient.id = :patientId AND LOWER(c.status) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Contract> findAllByPatientIdAndStatusLikeIgnoreCase(@Param("patientId") Long patientId,
                                                            @Param("search") String search,
                                                            Pageable pageable);

    @Query("select c from Contract c left join fetch c.medicalServices where c.id = :id")
    Optional<Contract> findByIdWithMedicalServices(@Param("id") Long id);

    List<Contract> findByCreatedAtBetween(LocalDateTime from, LocalDateTime to);

    @Query("""
    SELECT new com.clinica.clinica.reports.dto.DoctorContractCount(d.fullName, COUNT(c))
    FROM Contract c JOIN c.doctor d WHERE c.createdAt BETWEEN :from AND :to GROUP BY d.fullName""")
    List<DoctorContractCount> countContractsByDoctor(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);
} 
