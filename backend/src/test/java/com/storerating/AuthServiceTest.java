package com.storerating;

import com.storerating.config.JwtUtil;
import com.storerating.dto.AuthResponse;
import com.storerating.dto.LoginRequest;
import com.storerating.dto.RegisterRequest;
import com.storerating.entity.Role;
import com.storerating.entity.User;
import com.storerating.repository.UserRepository;
import com.storerating.service.AuthService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtUtil jwtUtil;

    @InjectMocks
    private AuthService authService;

    @Test
    public void testRegisterNewUserSuccess() {
        RegisterRequest request = new RegisterRequest();
        request.setName("Rahul Verma");
        request.setEmail("rahul@example.com");
        request.setPassword("secret123");
        request.setAddress("Pune, Maharashtra");

        User savedUser = new User("Rahul Verma", "rahul@example.com", "hashedPassword", "Pune, Maharashtra", Role.NORMAL_USER);
        savedUser.setId(1L);

        when(userRepository.existsByEmail("rahul@example.com")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("hashedPassword");
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(jwtUtil.generateToken("rahul@example.com", "NORMAL_USER")).thenReturn("mock-jwt-token");

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertEquals("rahul@example.com", response.getEmail());
        assertEquals("NORMAL_USER", response.getRole());
        assertEquals("mock-jwt-token", response.getToken());
    }

    @Test
    public void testRegisterDuplicateEmailThrowsException() {
        RegisterRequest request = new RegisterRequest();
        request.setName("Existing User");
        request.setEmail("existing@example.com");
        request.setPassword("secret123");
        request.setAddress("Mumbai, Maharashtra");

        when(userRepository.existsByEmail("existing@example.com")).thenReturn(true);

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> {
            authService.register(request);
        });
        assertTrue(ex.getMessage().contains("already registered"));
    }

    @Test
    public void testLoginSuccess() {
        LoginRequest request = new LoginRequest();
        request.setEmail("admin@storerating.com");
        request.setPassword("Admin@123");

        User admin = new User("System Admin", "admin@storerating.com", "hashedAdmin", "Pune", Role.SYSTEM_ADMIN);
        admin.setId(10L);

        when(userRepository.findByEmail("admin@storerating.com")).thenReturn(Optional.of(admin));
        when(passwordEncoder.matches("Admin@123", "hashedAdmin")).thenReturn(true);
        when(jwtUtil.generateToken("admin@storerating.com", "SYSTEM_ADMIN")).thenReturn("admin-token");

        AuthResponse response = authService.login(request);

        assertEquals("SYSTEM_ADMIN", response.getRole());
        assertEquals("admin-token", response.getToken());
    }

    @Test
    public void testLoginInvalidPasswordThrowsException() {
        LoginRequest request = new LoginRequest();
        request.setEmail("user@storerating.com");
        request.setPassword("wrongPassword");

        User user = new User("User One", "user@storerating.com", "hashedUser", "Pune", Role.NORMAL_USER);
        when(userRepository.findByEmail("user@storerating.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrongPassword", "hashedUser")).thenReturn(false);

        assertThrows(IllegalArgumentException.class, () -> authService.login(request));
    }
}
