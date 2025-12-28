package com.clinica.clinica.users.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.clinica.clinica.users.dto.*;
import com.clinica.clinica.users.service.UserService;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {
     private final UserService userService;

    @PostMapping("/register")
    public UserCreate registerUser(@RequestBody UserCreate userCreate){
        return userService.createUser(userCreate);
    }

    @GetMapping("/{id}")
    public UserGet findUser(@PathVariable int id){
        return userService.getUser(id);
    }

    @GetMapping("/me")
    public UserResponseProfile getMe(Authentication authentication) {
        // Вытаскивается из токена
        String username = authentication.getName();
        return userService.getMe(username);
    }
}
