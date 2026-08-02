package com.aerofleet.user_service.controller;

import com.aerofleet.user_service.dto.request.CreateUserProfileRequest;
import com.aerofleet.user_service.dto.request.UpdateUserProfileRequest;
import com.aerofleet.user_service.dto.response.UserProfileResponse;
import com.aerofleet.user_service.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping
    public UserProfileResponse createProfile(
            @Valid @RequestBody CreateUserProfileRequest request) {

        return userService.createProfile(request);
    }

    @GetMapping("/{authUserId}")
    public UserProfileResponse getProfile(
            @PathVariable Long authUserId) {

        return userService.getProfile(authUserId);
    }

    @PutMapping("/{authUserId}")
    public UserProfileResponse updateProfile(
            @PathVariable Long authUserId,
            @Valid @RequestBody UpdateUserProfileRequest request) {

        return userService.updateProfile(authUserId, request);
    }

    @DeleteMapping("/{authUserId}")
    public String deleteProfile(
            @PathVariable Long authUserId) {

        userService.deleteProfile(authUserId);

        return "User Profile Deleted Successfully";
    }

    @GetMapping("/me")
    public UserProfileResponse getMyProfile(Authentication authentication) {

        String email = authentication.getName();

        return userService.getProfileByEmail(email);
    }
}