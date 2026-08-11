package com.aerofleet.authentication.service.impl;

import com.aerofleet.authentication.client.UserServiceClient;
import com.aerofleet.authentication.dto.request.CreateUserProfileRequest;
import com.aerofleet.authentication.dto.request.LoginRequest;
import com.aerofleet.authentication.dto.request.RegisterRequest;
import com.aerofleet.authentication.dto.response.AuthResponse;
import com.aerofleet.authentication.dto.response.ProfileResponse;
import com.aerofleet.authentication.entity.Role;
import com.aerofleet.authentication.entity.UserAuth;
import com.aerofleet.authentication.exception.BadRequestException;
import com.aerofleet.authentication.exception.DuplicateResourceException;
import com.aerofleet.authentication.exception.ResourceNotFoundException;
import com.aerofleet.authentication.repository.RoleRepository;
import com.aerofleet.authentication.repository.UserAuthRepository;
import com.aerofleet.authentication.security.JwtService;
import com.aerofleet.authentication.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserAuthRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserServiceClient userServiceClient;

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        Role role = roleRepository.findByRoleName(request.getRole())
                .orElseThrow(() -> new BadRequestException("Invalid Role: " + request.getRole()));

        UserAuth user = UserAuth.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .enabled(true)
                .role(role)
                .build();

        user = userRepository.save(user);

        CreateUserProfileRequest profile =
                CreateUserProfileRequest.builder()
                        .authUserId(user.getId())
                        .firstName(request.getFirstName())
                        .lastName(request.getLastName())
                        .email(request.getEmail())
                        .phone(request.getPhone())
                        .address(request.getAddress())
                        .city(request.getCity())
                        .state(request.getState())
                        .country(request.getCountry())
                        .postalCode(request.getPostalCode())
                        .build();

        try {
            userServiceClient.createProfile(profile);
        } catch (feign.FeignException.Conflict e) {
            userRepository.delete(user);
            throw new DuplicateResourceException("Phone number already exists");
        } catch (Exception e) {
            userRepository.delete(user);
            throw e;
        }

        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(role.getRoleName())
                .message("User Registered Successfully")
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        UserAuth user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().getRoleName())
                .message("Login Successful")
                .build();
    }

    @Override
    public ProfileResponse getProfile(String email) {

        UserAuth user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return ProfileResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().getRoleName())
                .enabled(user.getEnabled())
                .build();
    }
}