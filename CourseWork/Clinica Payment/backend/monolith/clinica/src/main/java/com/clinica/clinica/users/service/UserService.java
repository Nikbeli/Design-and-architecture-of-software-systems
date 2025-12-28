package com.clinica.clinica.users.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.clinica.clinica.users.dto.EmployeeCreate;
import com.clinica.clinica.users.dto.EmployeeGet;
import com.clinica.clinica.users.dto.EmployeeUpdate;
import com.clinica.clinica.users.dto.UserCreate;
import com.clinica.clinica.users.dto.UserForSecurity;
import com.clinica.clinica.users.dto.UserGet;
import com.clinica.clinica.users.dto.UserResponseProfile;
import com.clinica.clinica.users.dto.UserUpdate;
import com.clinica.clinica.users.entity.Role;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.users.exception.UserAlreadyExistsException;
import com.clinica.clinica.users.mapper.UserMapper;
import com.clinica.clinica.users.repository.UserRepository;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    private final BCryptPasswordEncoder bCrypt = new BCryptPasswordEncoder(12);

    @Transactional()
    public UserCreate createUser(UserCreate userCreate) {
        User user = userMapper.toUser(userCreate);

        user.setPassword(bCrypt.encode(userCreate.password()));
        user.setRole(Role.PATIENT);

        return userMapper.toUserCreate(userRepository.save(user));
    }

    @Transactional
    public UserGet updateUser(Long id, UserUpdate userUpdate) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        user.setEmail(userUpdate.email());
        user.setRole(userUpdate.role());
        user.setFullName(userUpdate.fullName());
        user.setPhoneNumber(userUpdate.phoneNumber());
        user.setBirthDate(userUpdate.birthDate());
        user.setGender(userUpdate.gender());
        user.setPassword(bCrypt.encode(userUpdate.password()));
        user.setPassportNumber(userUpdate.passportNumber());
        user.setPassportDate(userUpdate.passportDate());
        user.setResidenceCity(userUpdate.residenceCity());

        userRepository.save(user);

        return userMapper.toUserGet(user);
    }

    @Transactional(readOnly = true)
    public UserGet getUser(long id) {
        User user = userRepository.findById(id).orElseThrow();
        return userMapper.toUserGet(user);
    }

    @Transactional(readOnly = true)
    public long getUserId(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return user.getId();
    }

    @Transactional(readOnly = true)
    public UserForSecurity getUserByEmail(String email) {
        return userMapper.toUserForSecurity(userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email)));
    }

    @Transactional(readOnly = true)
    public UserGet getPatientById(long id) {
        UserGet userGet = userMapper.toUserGet(userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + id)));

        UserGet patientGet = new UserGet(userGet.id(), userGet.email(), userGet.password(), userGet.gender(),
                userGet.fullName(), userGet.phoneNumber(), userGet.role(), userGet.birthDate(),
                userGet.passportNumber(), userGet.passportDate(), userGet.residenceCity());
        
        return patientGet;
    }

    @Transactional(readOnly = true)
    public EmployeeGet getEmployeeById(long id) {
        EmployeeGet employeeGet = userMapper.toEmployeeGet(userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + id)));

        EmployeeGet employee = new EmployeeGet(employeeGet.id(), employeeGet.email(), employeeGet.password(),
            employeeGet.fullName(), employeeGet.phoneNumber(), employeeGet.gender(), employeeGet.role(),
            employeeGet.birthDate(), employeeGet.residenceCity(), employeeGet.workExperience(), employeeGet.medicalPosition());
        
        return employee;
    }

    @Transactional(readOnly = true)
    public UserResponseProfile getMe(String email) {
        UserGet userGet = userMapper.toUserGet(userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email)));

        UserResponseProfile userResponseProfile = new UserResponseProfile(userGet.id(), userGet.email(),
                userGet.password(), userGet.gender(), userGet.fullName(), userGet.phoneNumber(), userGet.role(),
                userGet.birthDate(), userGet.passportNumber(), userGet.passportDate(), userGet.residenceCity());
        return userResponseProfile;
    }

    @Transactional(readOnly = true)
    public Page<UserGet> getAllUsers(String search, Pageable p) {
        Page<User> page = (search == null || search.isBlank())
                ? userRepository.findAll(p)
                : userRepository.findByEmailContainingIgnoreCaseOrPassportNumberContainingIgnoreCase(search, search, p);
        return page.map(userMapper::toUserGet);
    }

    @Transactional
    public void deleteUser(String name) {
        userRepository.deleteByEmail(name);
    }

    @Transactional()
    public EmployeeGet createEmployee(EmployeeCreate employeeCreate) {
        User user = userMapper.toUserFromEmployeeCreate(employeeCreate);

        user.setPassword(bCrypt.encode(employeeCreate.password()));
        user.setRole(Role.EMPLOYEE);

        try {
            return userMapper.toEmployeeGet(userRepository.save(user));
        } catch (DataIntegrityViolationException e) {
            throw new UserAlreadyExistsException(employeeCreate.email());
        }
    }

    @Transactional
    public EmployeeGet updateEmployee(Long id, EmployeeUpdate employeeUpdate) {
        User employee = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + id));
        employee.setEmail(employeeUpdate.email());
        employee.setRole(employeeUpdate.role());
        employee.setFullName(employeeUpdate.fullName());
        employee.setBirthDate(employeeUpdate.birthDate());
        employee.setPassword(bCrypt.encode(employeeUpdate.password()));
        employee.setWorkExperience(employeeUpdate.workExperience());
        employee.setGender(employeeUpdate.gender());
        employee.setPhoneNumber(employeeUpdate.phoneNumber());
        employee.setResidenceCity(employeeUpdate.residenceCity());
        employee.setMedicalPosition(employeeUpdate.medicalPosition());

        userRepository.save(employee);

        return userMapper.toEmployeeGet(employee);
    }

    @Transactional(readOnly = true)
    public Page<UserGet> getAllPatients(Pageable pageable, String search) {
        if (search == null || search.isBlank()) {
            return userRepository.findByRole(Role.PATIENT, pageable)
                    .map(userMapper::toUserGet);
        }

        return userRepository.searchByRoleAndEmailOrPassportOrFullName(Role.PATIENT, search, pageable)
                .map(userMapper::toUserGet);
    }

    @Transactional(readOnly = true)
    public Page<EmployeeGet> getAllEmployees(Pageable pageable, String search) {
        if (search == null || search.isBlank()) {
            return userRepository.findByRole(Role.EMPLOYEE, pageable)
                    .map(userMapper::toEmployeeGet);
        }

        return userRepository.searchByRoleAndEmailOrFullName(Role.EMPLOYEE, search, pageable)
                .map(userMapper::toEmployeeGet);
    }
}
