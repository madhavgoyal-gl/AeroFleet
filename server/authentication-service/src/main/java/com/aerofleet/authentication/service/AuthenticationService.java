package com.aerofleet.authentication.service;

import com.aerofleet.authentication.dto.request.LoginRequest;
import com.aerofleet.authentication.dto.request.RegisterRequest;
import com.aerofleet.authentication.dto.response.AuthResponse;
import com.aerofleet.authentication.dto.response.ProfileResponse;

public interface AuthenticationService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

    ProfileResponse getProfile(String email);

}