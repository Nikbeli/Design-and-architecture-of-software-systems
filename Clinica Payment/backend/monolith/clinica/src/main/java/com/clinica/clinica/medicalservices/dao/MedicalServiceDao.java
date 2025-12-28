package com.clinica.clinica.medicalservices.dao;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Repository;
import org.springframework.web.multipart.MultipartFile;

import com.clinica.clinica.medicalservices.dto.*;
import com.clinica.clinica.medicalservices.entity.MedicalService;
import com.clinica.clinica.medicalservices.mapper.MedicalServiceMapper;
import com.clinica.clinica.medicalservices.repository.MedicalServiceRepository;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Objects;
import java.util.UUID;

@Repository
@RequiredArgsConstructor
public class MedicalServiceDao {
    private final MedicalServiceRepository medicalServiceRepository;
    private final MedicalServiceMapper medicalServiceMapper;

    public MedicalServiceCreate createMedicalService(MedicalServiceCreate medicalServiceCreate, MultipartFile image) {
        String imageUrl = null;

        if (image != null && !image.isEmpty()) {
            try {
                // Генерация уникального имени файла
                String uuidShort = UUID.randomUUID().toString().substring(0, 4);
                long timestamp = System.currentTimeMillis();
                String filename = uuidShort + "_" + image.getOriginalFilename() + "_" + timestamp;
                Path uploadPath = Paths.get("uploads/medical_images");

                // Создание директории при необходимости
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                // Полный путь
                Path filePath = uploadPath.resolve(filename);

                // Сохраняем файл
                Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

                // Относительный путь сохраняем в БД
                imageUrl = "/medical_images/" + filename;
            } catch (IOException e) {
                throw new RuntimeException("Ошибка при сохранении изображения", e);
            }
        }

        MedicalService medicalService = medicalServiceMapper.toMedicalService(medicalServiceCreate);
        medicalService.setImageUrl(imageUrl);
        medicalServiceRepository.save(medicalService);
        return medicalServiceCreate;
    }

    public Page<MedicalServiceGet> getAllMedicalService(String search, BigDecimal minPrice, BigDecimal maxPrice,
            Pageable pageable) {
        Specification<MedicalService> spec = Specification.where(null);

        if (search != null && !search.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), "%" + search.toLowerCase() + "%"));
        }

        if (minPrice != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("price"), minPrice));
        }

        if (maxPrice != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("price"), maxPrice));
        }

        Page<MedicalService> page = medicalServiceRepository.findAll(spec, pageable);
        return page.map(medicalServiceMapper::fromMedicalService);
    }

    public MedicalServiceGet getMedicalServiceById(long id) {
        MedicalService medicalService = medicalServiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("medicalService not found with id " + id));
        return medicalServiceMapper.fromMedicalService(medicalService);
    }

    public MedicalService findByName(String name) {
        return medicalServiceRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException("medicalService name not found"));
    }

    public MedicalServiceGet updateMedicalService(long id, MedicalServiceUpdate medicalServiceUpdate,
            MultipartFile image) {
        MedicalService medicalService = medicalServiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("medicalService not found with id " + id));

        if (Objects.nonNull(medicalServiceUpdate.name()))
            medicalService.setName(medicalServiceUpdate.name());

        if (Objects.nonNull(medicalServiceUpdate.description()))
            medicalService.setDescription(medicalServiceUpdate.description());

        if (Objects.nonNull(medicalServiceUpdate.price()))
            medicalService.setPrice(medicalServiceUpdate.price());

        if (Objects.nonNull(medicalServiceUpdate.category()))
            medicalService.setCategory(medicalServiceUpdate.category());

        // Обновляем картинку, если пришла
        if (image != null && !image.isEmpty()) {
            try {
                // Удаляем старое изображение, если было
                if (medicalService.getImageUrl() != null) {
                    Path oldImagePath = Paths.get("uploads",
                            medicalService.getImageUrl().replace("/medical_images/", "medical_images/"));
                    Files.deleteIfExists(oldImagePath);
                }

                // Генерируем новое имя
                String uuidShort = UUID.randomUUID().toString().substring(0, 4);
                long timestamp = System.currentTimeMillis();
                String filename = uuidShort + "_" + image.getOriginalFilename() + "_" + timestamp;
                Path uploadPath = Paths.get("uploads/medical_images");

                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                Path filePath = uploadPath.resolve(filename);
                Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
                medicalService.setImageUrl("/medical_images/" + filename);
            } catch (IOException e) {
                throw new RuntimeException("Ошибка при обновлении изображения", e);
            }
        }

        return medicalServiceMapper.fromMedicalService(medicalServiceRepository.save(medicalService));
    }

    public void deleteMedicalService(long id) {
        MedicalService medicalService = medicalServiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("medicalService not found with id " + id));
        medicalServiceRepository.delete(medicalService);
    }
}
