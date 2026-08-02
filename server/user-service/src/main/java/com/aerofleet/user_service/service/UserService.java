package com.aerofleet.user_service.service;

import com.aerofleet.user_service.dto.request.CreateUserProfileRequest;
import com.aerofleet.user_service.dto.request.UpdateUserProfileRequest;
import com.aerofleet.user_service.dto.response.UserProfileResponse;

public interface UserService {

    UserProfileResponse createProfile(CreateUserProfileRequest request);

    UserProfileResponse getProfile(Long authUserId);

    UserProfileResponse updateProfile(
            Long authUserId,
            UpdateUserProfileRequest request
    );

    void deleteProfile(Long authUserId);

    UserProfileResponse getProfileByEmail(String email);
}