package com.clinica.clinica.medicalservices.mapper;

import org.mapstruct.*;

import com.clinica.clinica.medicalservices.dto.*;
import com.clinica.clinica.medicalservices.entity.MedicalService;

import java.util.Base64;
import java.util.List;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface MedicalServiceMapper {
    MedicalServiceGet fromMedicalService(MedicalService medicalService);

    MedicalService medicalServiceMedicalServiceGet(MedicalServiceGet medicalServiceGet);

    @Mapping(target = "id", ignore = true)
    MedicalService toMedicalService(MedicalServiceCreate medicalServiceCreate);

    List<MedicalServiceGet> toListMedicalServiceGet(List<MedicalService> medicalServices);

    default String toBase64(byte[] image_data) {
        return image_data != null ? Base64.getEncoder().encodeToString(image_data) : null;
    }
}
