package com.aerofleet.authentication.controller;

import com.aerofleet.authentication.dto.request.LoginRequest;
import com.aerofleet.authentication.dto.request.RegisterRequest;
import com.aerofleet.authentication.dto.response.ApiResponse;
import com.aerofleet.authentication.dto.response.AuthResponse;
import com.aerofleet.authentication.dto.response.ProfileResponse;
import com.aerofleet.authentication.service.AuthenticationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    /**
     * Register User
     */
    @PostMapping("/register")
    public ApiResponse<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        return ApiResponse.success(
                "User registered successfully",
                authenticationService.register(request)
        );
    }

    /**
     * Login User
     */
    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        return ApiResponse.success(
                "Login successful",
                authenticationService.login(request)
        );
    }

    /**
     * Logged-in User Profile
     */
    @GetMapping("/profile")
    public ApiResponse<ProfileResponse> getProfile(Authentication authentication) {

        return ApiResponse.success(
                "Profile fetched successfully",
                authenticationService.getProfile(authentication.getName())
        );
    }

}