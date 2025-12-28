package com.clinica.clinica;

import java.time.LocalDate;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.clinica.clinica.users.entity.Gender;
import com.clinica.clinica.users.entity.Role;
import com.clinica.clinica.users.entity.User;
import com.clinica.clinica.users.repository.UserRepository;

import jakarta.annotation.PostConstruct;

@SpringBootApplication
public class ClinicaApplication {
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;


	public ClinicaApplication(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}


	public static void main(String[] args) {
		SpringApplication.run(ClinicaApplication.class, args);
	}

	@PostConstruct
	public void init() {
		if (userRepository.findByEmail("nikbel2004@bk.ru").isEmpty()) {
			User admin = User.builder()
					.email("nikbel2004@bk.ru")
					.password(passwordEncoder.encode("12345678")) // Пароль обязательно шифруем!
					.role(Role.ADMIN)
					.gender(Gender.Мужской)
					.birthDate(LocalDate.of(2001, 1, 18))
					.fullName("Никита Беляев")
					.phoneNumber("89123456789")
					.passportNumber("1234 567890")
					.passportDate(LocalDate.of(2019, 5, 12))
					.residenceCity("Москва")
					.workExperience(5)
					.build();

			userRepository.save(admin);
			System.out.println("Admin user created with");
		}
	}

}
