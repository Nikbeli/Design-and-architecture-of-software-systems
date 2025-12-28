package com.clinica.clinica.users.controller;

import com.clinica.clinica.users.dto.*;
import com.clinica.clinica.users.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/admin")
public class AdminController {
    private final UserService userService;

    @PostMapping("/users/employee")
    public EmployeeGet createEmployee(@RequestBody EmployeeCreate employeeCreate) {
        return userService.createEmployee(employeeCreate);
    }

    @GetMapping("/employee/{id}")
    public EmployeeGet findEmployee(@PathVariable Long id) {
        return userService.getEmployeeById(id);
    }

    @PutMapping("/employee/{id}")
    public ResponseEntity<EmployeeGet> updateEmployee(@PathVariable Long id, @RequestBody EmployeeUpdate employeeUpdate) {
        return ResponseEntity.ok(userService.updateEmployee(id, employeeUpdate));
    }

    @GetMapping("/users/{email}")
    public UserForSecurity findUser(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<UserGet> updateUser(@PathVariable Long id, @RequestBody UserUpdate userUpdate) {
        return ResponseEntity.ok(userService.updateUser(id, userUpdate));
    }

    @GetMapping("/users/user/{email}/id")
    public Long getIdUser(@PathVariable String email) {
        return userService.getUserId(email);
    }

    @DeleteMapping("/users/{email}")
    public ResponseEntity<Void> deleteUser(@PathVariable String email) {
        userService.deleteUser(email);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/users")
    public Page<UserGet> getAllUsers(@RequestParam(value = "search", required = false) String search, Pageable pageable) {
        return userService.getAllUsers(search, pageable);
    }

    @GetMapping("/patients")
    public Page<UserGet> getAllPatients(@RequestParam(value = "search", required = false) String search, Pageable pageable) {
        return userService.getAllPatients(pageable, search);
    }

    @GetMapping("/employees")
    public Page<EmployeeGet> getAllEmployees(@RequestParam(value = "search", required = false) String search, Pageable pageable) {
        return userService.getAllEmployees(pageable, search);
    }
}
