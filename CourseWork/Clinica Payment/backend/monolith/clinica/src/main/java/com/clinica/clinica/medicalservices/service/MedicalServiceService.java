package com.clinica.clinica.medicalservices.service;

import lombok.RequiredArgsConstructor;

import java.math.BigDecimal;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.medicalservices.dao.MedicalServiceDao;
import com.clinica.clinica.medicalservices.dto.*;
import com.clinica.clinica.medicalservices.entity.MedicalService;

@Service
@RequiredArgsConstructor
public class MedicalServiceService {
    private final MedicalServiceDao medicalServiceDao;

    public MedicalServiceCreate createMedicalService(MedicalServiceCreate medicalServiceCreate, MultipartFile image) {
        return medicalServiceDao.createMedicalService(medicalServiceCreate, image);
    }

    public Page<MedicalServiceGet> getAllMedicalService(String search, BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        return medicalServiceDao.getAllMedicalService(search, minPrice, maxPrice, pageable);
    }
    
    public MedicalServiceGet getById(long id) {
        return medicalServiceDao.getMedicalServiceById(id);
    }

    public MedicalService getByName(String name) {
        return medicalServiceDao.findByName(name);
    }

    public MedicalServiceGet updateMedicalService(long id, MedicalServiceUpdate medicalServiceUpdate, MultipartFile image) {
        return medicalServiceDao.updateMedicalService(id, medicalServiceUpdate, image);
    }

    public void deleteMedicalService(int id) {
        medicalServiceDao.deleteMedicalService(id);
    }
}
