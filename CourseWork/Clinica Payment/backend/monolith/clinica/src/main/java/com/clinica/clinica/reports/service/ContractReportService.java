package com.clinica.clinica.reports.service;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.OutputStream;
import java.io.StringWriter;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;

import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.contracts.repository.ContractRepository;
import com.clinica.clinica.reports.dto.ContractReport;
import com.clinica.clinica.reports.dto.MedicalAgreement;
import com.clinica.clinica.reports.dto.MedicalServiceReport;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.users.repository.UserRepository;

import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContractReportService {
        private final ContractRepository contractRepository;
        private final UserRepository userRepository;
        private final Configuration freemarkerConfig;

        public byte[] generateContractPdf(Long contractId) throws IOException, TemplateException {
                // Загрузка контракта
                Contract contract = contractRepository.findByIdWithMedicalServices(contractId)
                                .orElseThrow(() -> new RuntimeException("Договор не найден"));

                // Загрузка участников
                User patient = userRepository.findById(contract.getPatient().getId())
                                .orElseThrow(() -> new RuntimeException("Пациент не найден"));

                User employee = contract.getEmployee() != null
                                ? userRepository.findById(contract.getEmployee().getId()).orElse(null)
                                : null;

                User doctor = contract.getDoctor() != null
                                ? userRepository.findById(contract.getDoctor().getId()).orElse(null)
                                : null;

                // DTO услуг
                List<MedicalServiceReport> services = contract.getMedicalServices().stream()
                                .map(ms -> new MedicalServiceReport(
                                                ms.getId(),
                                                ms.getName(),
                                                ms.getDescription(),
                                                ms.getPrice(),
                                                ms.getCategory().name()))
                                .toList();

                // DTO контракта
                ContractReport dto = new ContractReport(
                                contract.getId(),
                                patient.getId(),
                                patient.getFullName(),
                                patient.getBirthDate(),
                                patient.getResidenceCity(),
                                patient.getPhoneNumber(),
                                patient.getEmail(),
                                patient.getPassportNumber(),
                                patient.getPassportDate(),
                                employee != null ? employee.getId() : null,
                                employee != null ? employee.getFullName() : null,
                                doctor != null ? doctor.getId() : null,
                                doctor != null ? doctor.getFullName() : null,
                                contract.getCreatedAt(),
                                contract.getTotalAmount(),
                                contract.getStatus().name(),
                                services);
                System.out.println("Contract DTO: " + dto);
                log.info("Contract dto " + dto + "успешно получены");

                // Подготовка данных для шаблона
                Map<String, Object> data = new HashMap<>();
                data.put("contract", dto);
                data.put("dateFormatted", dto.createdAt().format(DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm")));
                data.put("dateBirth", dto.dateBirth().format(DateTimeFormatter.ofPattern("dd.MM.yyyy")));
                data.put("passportDate", dto.passportDate().format(DateTimeFormatter.ofPattern("dd.MM.yyyy")));

                log.info(data + "некоторые данные готовы к выгрузке");

                // Генерация HTML
                String html = generateHtml(data, "contract_report.ftl");

                log.info("HTML сгенерирован");

                // Конвертация в PDF
                try (ByteArrayOutputStream os = new ByteArrayOutputStream()) {
                        toPdf(html, os);
                        return os.toByteArray();
                }
        }

        private String generateHtml(Map<String, Object> data, String templateName)
                        throws IOException, TemplateException {
                Template template = freemarkerConfig.getTemplate(templateName);
                try (StringWriter writer = new StringWriter()) {
                        template.process(data, writer);
                        return writer.toString();
                }
        }

        private void toPdf(String html, OutputStream os) throws IOException {
                PdfRendererBuilder builder = new PdfRendererBuilder();
                builder.useFastMode();

                // Указание базового пути (для загрузки ресурсов, изображений, css и т.д.)
                String baseUrl = new File("src/main/resources").toURI().toString();
                builder.withHtmlContent(html, baseUrl);

                // Подключаем шрифт DejaVuSans.ttf
                builder.useFont(() -> getClass().getResourceAsStream("/fonts/times.ttf"), "TimesNewRoman");
                log.info("Подключение шрифта");

                builder.toStream(os);
                builder.run();
        }

        public byte[] generateMedicalAgreement(Long userId) throws IOException, TemplateException {
                // Загрузка пациента
                User patient = userRepository.findById(userId)
                                .orElseThrow(() -> new RuntimeException("Пациент не найден"));

                // DTO документа
                MedicalAgreement dto = new MedicalAgreement(
                                patient.getFullName(),
                                patient.getBirthDate(),
                                patient.getEmail(),
                                patient.getPhoneNumber(),
                                patient.getResidenceCity(),
                                patient.getPassportNumber(),
                                patient.getPassportDate(),
                                patient.getGender());
                // System.out.println("Contract DTO: " + dto);

                log.info("Contract dto " + dto + "успешно получены");

                // Подготовка данных для шаблона
                Map<String, Object> data = new HashMap<>();
                data.put("agreement", dto);
                data.put("dateBirth", dto.dateBirth().format(DateTimeFormatter.ofPattern("dd.MM.yyyy")));

                log.info("Некоторые данные прошли подготовку к генерации");

                // Генерация HTML
                String html = generateMedicalAgreementHtml(data, "medical_agreement.ftl");

                log.info("html сгенерирован");

                // Конвертация в PDF
                try (ByteArrayOutputStream os = new ByteArrayOutputStream()) {
                        toPdf(html, os);
                        return os.toByteArray();
                }
        }

        private String generateMedicalAgreementHtml(Map<String, Object> data, String templateName)
                        throws IOException, TemplateException {
                Template template = freemarkerConfig.getTemplate(templateName);
                try (StringWriter writer = new StringWriter()) {
                        template.process(data, writer);
                        return writer.toString();
                }
        }
}
