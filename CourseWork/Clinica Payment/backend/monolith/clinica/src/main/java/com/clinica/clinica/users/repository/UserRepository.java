package com.clinica.clinica.users.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.clinica.clinica.users.entity.Role;
import com.clinica.clinica.users.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
        Optional<User> findById(long id);

        Optional<User> findByEmail(String email);

        void deleteByEmail(String email);

        Page<User> findByEmailContainingIgnoreCase(String email, Pageable pageable);

        Page<User> findByEmailContainingIgnoreCaseOrPassportNumberContainingIgnoreCase(String email,
                        String passportNumber,
                        Pageable pageable);

        @Query("""
                            SELECT u FROM User u
                            WHERE u.role = :role AND
                                  (LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')) OR
                                   LOWER(u.passportNumber) LIKE LOWER(CONCAT('%', :search, '%')) OR
                                   LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%')))
                        """)
        Page<User> searchByRoleAndEmailOrPassportOrFullName(Role role, String search, Pageable pageable);

        @Query("""
                            SELECT u FROM User u
                            WHERE u.role = :role AND
                                  (LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')) OR
                                   LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%')))
                        """)
        Page<User> searchByRoleAndEmailOrFullName(Role role, String search, Pageable pageable);

        Page<User> findByRole(Role role, Pageable pageable);
}
