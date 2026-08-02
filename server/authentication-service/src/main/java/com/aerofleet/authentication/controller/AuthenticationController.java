package com.aerofleet.authentication.controller;

import com.aerofleet.authentication.dto.request.LoginRequest;
import com.aerofleet.authentication.dto.request.RegisterRequest;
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
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {

        return authenticationService.register(request);

    }

    /**
     * Login User
     */
    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {

        return authenticationService.login(request);

    }

    /**
     * Logged-in User Profile
     */
    @GetMapping("/profile")
    public ProfileResponse getProfile(Authentication authentication) {

        return authenticationService.getProfile(authentication.getName());

    }

}