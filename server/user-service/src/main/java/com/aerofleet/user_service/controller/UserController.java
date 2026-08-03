package com.aerofleet.user_service.controller;

import com.aerofleet.user_service.dto.request.CreateUserProfileRequest;
import com.aerofleet.user_service.dto.request.UpdateUserProfileRequest;
import com.aerofleet.user_service.dto.response.ApiResponse;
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
    public ApiResponse<UserProfileResponse> createProfile(
            @Valid @RequestBody CreateUserProfileRequest request) {

        return ApiResponse.success(
                "User Profile created successfully",
                userService.createProfile(request)
        );
    }

    @GetMapping("/{authUserId}")
    public ApiResponse<UserProfileResponse> getProfile(
            @PathVariable Long authUserId) {

        return ApiResponse.success(
                "User Profile fetched successfully",
                userService.getProfile(authUserId)
        );
    }

    @PutMapping("/{authUserId}")
    public ApiResponse<UserProfileResponse> updateProfile(
            @PathVariable Long authUserId,
            @Valid @RequestBody UpdateUserProfileRequest request) {

        return ApiResponse.success(
                "User Profile updated successfully",
                userService.updateProfile(authUserId, request)
        );
    }

    @DeleteMapping("/{authUserId}")
    public ApiResponse<String> deleteProfile(
            @PathVariable Long authUserId) {

        userService.deleteProfile(authUserId);

        return ApiResponse.success(
                "User Profile deleted successfully",
                null
        );
    }

    @GetMapping("/me")
    public ApiResponse<UserProfileResponse> getMyProfile(
            Authentication authentication) {

        String email = authentication.getName();

        return ApiResponse.success(
                "User Profile fetched successfully",
                userService.getProfileByEmail(email)
        );
    }
}