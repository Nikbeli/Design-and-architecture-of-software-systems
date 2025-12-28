package com.clinica.clinica.users.mapper;

import java.util.List;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;

import com.clinica.clinica.users.dto.EmployeeCreate;
import com.clinica.clinica.users.dto.EmployeeGet;
import com.clinica.clinica.users.dto.UserCreate;
import com.clinica.clinica.users.dto.UserForSecurity;
import com.clinica.clinica.users.dto.UserGet;
import com.clinica.clinica.users.entity.User;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface UserMapper {
    @Mapping(target = "role", source = "role")
    UserGet toUserGet(User user);

    @Mapping(target = "role", source = "role")
    EmployeeGet toEmployeeGet(User user);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "workExperience", ignore = true)
    User toUser(UserCreate userCreate);

    UserCreate toUserCreate(User user);

    List<UserGet> toUserGetList(List<User> users);

    UserForSecurity toUserForSecurity(User user);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "passportNumber", ignore = true)
    @Mapping(target = "passportDate", ignore = true)
    User toUserFromEmployeeCreate(EmployeeCreate employeeCreate);
}
