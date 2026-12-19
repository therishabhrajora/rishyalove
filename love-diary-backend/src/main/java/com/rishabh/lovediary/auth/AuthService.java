package com.rishabh.lovediary.auth;

import java.util.Locale;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rishabh.lovediary.auth.RegisterRequestDTO;
import com.rishabh.lovediary.auth.RegisterResponseDTO;
import com.rishabh.lovediary.common.exception.EmailAlreadyExistsException;
import com.rishabh.lovediary.entity.User;
import com.rishabh.lovediary.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

        private final UserRepository userRepository;
        private final JwtService jwtService;
        private final PasswordEncoder passwordEncoder;

        @Transactional
        public RegisterResponseDTO register(RegisterRequestDTO request) {
                if (userRepository.count() > 0) {
                        throw new IllegalStateException("Registration is closed. An account already exists.");
                }

                String normalizedEmail = request.getEmail()
                                .trim()
                                .toLowerCase(Locale.ROOT);

                String normalizedUsername = request.getUsername().trim();

                // Check duplicate email
                if (userRepository.existsByEmail(normalizedEmail)) {
                        throw new EmailAlreadyExistsException(
                                        "An account with this email already exists");
                }

                // Check duplicate username
                if (userRepository.existsByUsername(normalizedUsername)) {
                        throw new IllegalArgumentException(
                                        "This username is already taken");
                }

                // Create user entity
                User user = new User();

                user.setUsername(normalizedUsername);
                user.setEmail(normalizedEmail);

                // Hash password before storing
                String encodedPassword = passwordEncoder.encode(request.getPassword());

                user.setPassword(encodedPassword);

                // Save user in PostgreSQL
                User savedUser = userRepository.save(user);

                // Return safe response
                return new RegisterResponseDTO(
                                savedUser.getId(),
                                savedUser.getUsername(),
                                savedUser.getEmail(),
                                savedUser.getCreatedAt(),
                                "Registration successful");
        }

        public LoginResponse login(LoginRequest request) {

                String email = request.getEmail()
                                .trim()
                                .toLowerCase(Locale.ROOT);

                // Find user by email
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new BadCredentialsException(
                                                "Invalid email or password"));

                // Verify password
                boolean passwordMatches = passwordEncoder.matches(
                                request.getPassword(),
                                user.getPassword());

                if (!passwordMatches) {
                        throw new BadCredentialsException(
                                        "Invalid email or password");
                }

                // Generate JWT token
                String token = jwtService.generateToken(user.getEmail());

                return new LoginResponse(
                                user.getId(),
                                user.getUsername(),
                                user.getEmail(),
                                token,
                                jwtService.getExpiration());
        }
}