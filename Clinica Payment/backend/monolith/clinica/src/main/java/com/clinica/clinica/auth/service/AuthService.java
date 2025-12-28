package com.clinica.clinica.auth.service;

import com.clinica.clinica.auth.dto.ForgotPasswordRequest;
import com.clinica.clinica.auth.dto.OtpVerifyRequest;
import com.clinica.clinica.auth.dto.ResendOtpRequest;
import com.clinica.clinica.auth.dto.ResetPasswordRequest;
import com.clinica.clinica.auth.dto.UserLogin;
import com.clinica.clinica.auth.jwt.JwtService;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.users.repository.UserRepository;

import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Date;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final OtpService otpService;
    private final UserRepository userRepository;

    private final BCryptPasswordEncoder bCrypt = new BCryptPasswordEncoder(12);

    public void loginAndSendOtp(UserLogin userLogin) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(userLogin.email(), userLogin.password()));

        if (!authentication.isAuthenticated()) {
            throw new RuntimeException("Invalid login or password");
        }

        User user = userRepository.findByEmail(userLogin.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("Пользователь успешно прошёл проверку, ему направлен код");

        otpService.generateAndSendOtp(user.getEmail());
    }

    public void forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("Пользователь найден.");

        otpService.generateAndSendOtp(user.getEmail());
    }

    public void repeatOtpCode(ResendOtpRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("Пользователь найден.");

        otpService.generateAndSendOtp(user.getEmail());
    }

    public void verifyOtpForgotPassword(OtpVerifyRequest request) {
        boolean verified = otpService.verifyOtp(request.email(), request.otp());

        if (!verified) {
            throw new RuntimeException("Invalid or expired OTP");
        }

        log.info("Код успешно прошёл проверку");
    }

    public void resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setPassword(bCrypt.encode(request.newPassword()));
        log.info("User {email} сменил пароль", request.email());

        userRepository.save(user);
    }

    public String verifyAndGenerateToken(OtpVerifyRequest request) {
        boolean verified = otpService.verifyOtp(request.email(), request.otp());

        if (!verified) {
            throw new RuntimeException("Invalid or expired OTP");
        }

        log.info("User {email} прошёл проверку по коду", request.email());

        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("User {email} найден", request.email());

        return jwtService.generateToken(user.getEmail(), user.getRole().name());
    }

    public void validToken(String token) {
        try {
            Claims claims = jwtService.extractAllClaim(token);
            Date expiration = claims.getExpiration();

            if (expiration.before(new Date())) {
                throw new RuntimeException("Token expired");
            }

            log.info("Токен является валидным и выдан пользователю");

        } catch (Exception e) {
            throw new RuntimeException("Invalid token", e);
        }
    }
}
