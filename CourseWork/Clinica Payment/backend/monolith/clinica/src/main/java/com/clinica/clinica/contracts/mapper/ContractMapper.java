package com.clinica.clinica.contracts.mapper;

import org.mapstruct.*;

import com.clinica.clinica.contracts.entity.Contract;
import com.clinica.clinica.medicalservices.entity.MedicalService;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.contracts.dto.*;

import java.util.stream.Collectors;
import java.util.List;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface ContractMapper {
    @Mapping(target = "patient", source = "patient.id")
    @Mapping(target = "employee", source = "employee.id")
    @Mapping(target = "doctor", source = "doctor.id")
    @Mapping(target = "medicalServiceIds", source = "medicalServices")
    ContractGet fromContract(Contract contract);

    @Mapping(target = "patient.id", source = "patient")
    @Mapping(target = "employee.id", source = "employee")
    @Mapping(target = "doctor.id", source = "doctor")
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "medicalServices", source = "medicalServiceIds", qualifiedByName = "mapIdToMedicalService")
    @Mapping(target = "payment", ignore = true)
    Contract ContractContractGet(ContractGet ContractGet);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "totalAmount", ignore = true)
    @Mapping(target = "medicalServices", ignore = true)
    @Mapping(target = "payment", ignore = true)
    @Mapping(target = "status", ignore = true)
    Contract toContract(ContractCreate ContractCreate);

    List<ContractGet> toListContractGet(List<Contract> Contracts);

    @Mapping(target = "patient", source = "patient.id")
    @Mapping(target = "employee", source = "employee.id")
    @Mapping(target = "doctor", source = "doctor.id")
    @Mapping(target = "medicalServices", source = "medicalServices")
    ContractGetDetailed toContractGetDetailed(Contract contract);

    @Named("mapMedicalServiceToId")
    default Long mapMedicalServiceToId(MedicalService service) {
        return service.getId();
    }

    @Named("mapIdToMedicalService")
    default MedicalService mapIdToMedicalService(Long id) {
        MedicalService service = new MedicalService();
        service.setId(id);
        return service;
    }

    default User map(Long id) {
        User user = new User();
        user.setId(id);
        return user;
    }

    default List<Long> mapMedicalServicesToIds(List<MedicalService> services) {
    if (services == null) {
        return null;
    }
    return services.stream().map(MedicalService::getId).collect(Collectors.toList());
    }
}
