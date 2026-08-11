package com.aerofleet.user_service.service.impl;

import com.aerofleet.user_service.dto.request.CreateUserProfileRequest;
import com.aerofleet.user_service.dto.request.UpdateUserProfileRequest;
import com.aerofleet.user_service.dto.response.UserProfileResponse;
import com.aerofleet.user_service.entity.UserProfile;
import com.aerofleet.user_service.exception.BadRequestException;
import com.aerofleet.user_service.exception.DuplicateResourceException;
import com.aerofleet.user_service.exception.ResourceNotFoundException;
import com.aerofleet.user_service.repository.UserProfileRepository;
import com.aerofleet.user_service.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserProfileRepository repository;

    @Override
    public UserProfileResponse createProfile(CreateUserProfileRequest request) {

        if (repository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("User Profile Already Exists");
        }

        if (repository.existsByPhone(request.getPhone())) {
            throw new DuplicateResourceException("Phone number already exists");
        }

        UserProfile profile = UserProfile.builder()
                .authUserId(request.getAuthUserId())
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

        profile = repository.save(profile);

        return mapToResponse(profile);
    }

    @Override
    public UserProfileResponse getProfile(Long authUserId) {

        UserProfile profile = repository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User Profile Not Found"));

        return mapToResponse(profile);
    }

    @Override
    public UserProfileResponse updateProfile(Long authUserId,
                                             UpdateUserProfileRequest request) {

        UserProfile profile = repository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User Profile Not Found"));

        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCountry(request.getCountry());
        profile.setPostalCode(request.getPostalCode());

        profile = repository.save(profile);

        return mapToResponse(profile);
    }

    @Override
    public void deleteProfile(Long authUserId) {

        UserProfile profile = repository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new BadRequestException("Invalid Credential"));

        repository.delete(profile);
    }

    private UserProfileResponse mapToResponse(UserProfile profile) {

        return UserProfileResponse.builder()
                .id(profile.getId())
                .authUserId(profile.getAuthUserId())
                .firstName(profile.getFirstName())
                .lastName(profile.getLastName())
                .email(profile.getEmail())
                .phone(profile.getPhone())
                .address(profile.getAddress())
                .city(profile.getCity())
                .state(profile.getState())
                .country(profile.getCountry())
                .postalCode(profile.getPostalCode())
                .build();
    }

    public UserProfileResponse getProfileByEmail(String email) {

        UserProfile profile = repository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));

        return mapToResponse(profile);
    }
}