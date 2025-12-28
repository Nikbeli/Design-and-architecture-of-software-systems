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
@RequestMapping("/api/v1/employee")
public class EmployeeController {
    
    private final UserService userService;

    @PostMapping("/users/createPatient")
    public UserCreate createPatient(@RequestBody UserCreate userCreate){
        return userService.createUser(userCreate);
    }

    @GetMapping("/users/{email}")
    public UserForSecurity findUser(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }

    @GetMapping("/patient/{id}")
    public UserGet findPatient(@PathVariable Long id) {
        return userService.getPatientById(id);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<UserGet> updateUser(@PathVariable Long id, @RequestBody UserUpdate userUpdate) {
        return ResponseEntity.ok(userService.updateUser(id, userUpdate));
    }

    @DeleteMapping("/users/{email}")
    public ResponseEntity<Void> deleteUser(@PathVariable String email) {
        userService.deleteUser(email);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/users/user/{email}/id")
    public Long getIdUser(@PathVariable String email) {
        return userService.getUserId(email);
    }

    @GetMapping("/patients")
    public Page<UserGet> getAllPatients(@RequestParam(value = "search", required = false) String search, Pageable pageable) {
        return userService.getAllPatients(pageable, search);
    }
}
