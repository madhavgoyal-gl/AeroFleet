package com.aerofleet.authentication.service.impl;

import com.aerofleet.authentication.client.UserServiceClient;
import com.aerofleet.authentication.dto.request.LoginRequest;
import com.aerofleet.authentication.dto.request.RegisterRequest;
import com.aerofleet.authentication.dto.response.AuthResponse;
import com.aerofleet.authentication.entity.Role;
import com.aerofleet.authentication.entity.UserAuth;
import com.aerofleet.authentication.exception.DuplicateResourceException;
import com.aerofleet.authentication.exception.ResourceNotFoundException;
import com.aerofleet.authentication.repository.RoleRepository;
import com.aerofleet.authentication.repository.UserAuthRepository;
import com.aerofleet.authentication.security.JwtService;
import feign.FeignException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthenticationServiceImplTest {

    @Mock
    private UserAuthRepository userRepository;
    @Mock
    private RoleRepository roleRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;
    @Mock
    private AuthenticationManager authenticationManager;
    @Mock
    private UserServiceClient userServiceClient;

    @InjectMocks
    private AuthenticationServiceImpl authenticationService;

    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;
    private UserAuth user;
    private Role role;

    @BeforeEach
    void setUp() {
        registerRequest = RegisterRequest.builder()
                .firstName("Test")
                .lastName("User")
                .email("test@example.com")
                .password("password")
                .phone("1234567890")
                .role("CUSTOMER")
                .build();

        loginRequest = LoginRequest.builder()
                .email("test@example.com")
                .password("password")
                .build();

        role = Role.builder().roleName("CUSTOMER").build();
        
        user = UserAuth.builder()
                .id(1L)
                .email("test@example.com")
                .password("encoded_password")
                .role(role)
                .build();
    }

    @Test
    void testRegisterSuccess() {
        when(userRepository.existsByEmail(anyString())).thenReturn(false);
        when(roleRepository.findByRoleName(anyString())).thenReturn(Optional.of(role));
        when(passwordEncoder.encode(anyString())).thenReturn("encoded_password");
        when(userRepository.save(any(UserAuth.class))).thenReturn(user);
        when(jwtService.generateToken(any(UserAuth.class))).thenReturn("mock_token");

        AuthResponse response = authenticationService.register(registerRequest);

        assertNotNull(response);
        assertEquals("mock_token", response.getToken());
        assertEquals("test@example.com", response.getEmail());
        verify(userServiceClient, times(1)).createProfile(any());
    }

    @Test
    void testRegisterDuplicateEmail() {
        when(userRepository.existsByEmail(anyString())).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> {
            authenticationService.register(registerRequest);
        });

        verify(userRepository, never()).save(any());
        verify(userServiceClient, never()).createProfile(any());
    }

    @Test
    void testRegisterDuplicatePhoneRollback() {
        when(userRepository.existsByEmail(anyString())).thenReturn(false);
        when(roleRepository.findByRoleName(anyString())).thenReturn(Optional.of(role));
        when(passwordEncoder.encode(anyString())).thenReturn("encoded_password");
        when(userRepository.save(any(UserAuth.class))).thenReturn(user);
        
        // Mock feign exception
        doThrow(FeignException.Conflict.class).when(userServiceClient).createProfile(any());

        assertThrows(DuplicateResourceException.class, () -> {
            authenticationService.register(registerRequest);
        });

        verify(userRepository, times(1)).delete(any(UserAuth.class));
    }

    @Test
    void testLoginSuccess() {
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(jwtService.generateToken(any(UserAuth.class))).thenReturn("mock_token");

        AuthResponse response = authenticationService.login(loginRequest);

        assertNotNull(response);
        assertEquals("mock_token", response.getToken());
        assertEquals("test@example.com", response.getEmail());
        verify(authenticationManager, times(1)).authenticate(any());
    }
}
