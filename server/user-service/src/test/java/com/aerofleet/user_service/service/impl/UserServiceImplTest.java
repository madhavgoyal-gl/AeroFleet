package com.aerofleet.user_service.service.impl;

import com.aerofleet.user_service.dto.request.CreateUserProfileRequest;
import com.aerofleet.user_service.dto.request.UpdateUserProfileRequest;
import com.aerofleet.user_service.dto.response.UserProfileResponse;
import com.aerofleet.user_service.entity.UserProfile;
import com.aerofleet.user_service.exception.DuplicateResourceException;
import com.aerofleet.user_service.exception.ResourceNotFoundException;
import com.aerofleet.user_service.repository.UserProfileRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceImplTest {

    @Mock
    private UserProfileRepository repository;

    @InjectMocks
    private UserServiceImpl userService;

    private CreateUserProfileRequest createRequest;
    private UserProfile userProfile;

    @BeforeEach
    void setUp() {
        createRequest = CreateUserProfileRequest.builder()
                .authUserId(1L)
                .firstName("Test")
                .lastName("User")
                .email("test@example.com")
                .phone("1234567890")
                .build();

        userProfile = UserProfile.builder()
                .id(1L)
                .authUserId(1L)
                .firstName("Test")
                .lastName("User")
                .email("test@example.com")
                .phone("1234567890")
                .build();
    }

    @Test
    void testCreateProfileSuccess() {
        when(repository.existsByEmail(anyString())).thenReturn(false);
        when(repository.existsByPhone(anyString())).thenReturn(false);
        when(repository.save(any(UserProfile.class))).thenReturn(userProfile);

        UserProfileResponse response = userService.createProfile(createRequest);

        assertNotNull(response);
        assertEquals("test@example.com", response.getEmail());
        assertEquals("1234567890", response.getPhone());
    }

    @Test
    void testCreateProfileDuplicateEmail() {
        when(repository.existsByEmail(anyString())).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> {
            userService.createProfile(createRequest);
        });

        verify(repository, never()).save(any());
    }

    @Test
    void testCreateProfileDuplicatePhone() {
        when(repository.existsByEmail(anyString())).thenReturn(false);
        when(repository.existsByPhone(anyString())).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> {
            userService.createProfile(createRequest);
        });

        verify(repository, never()).save(any());
    }

    @Test
    void testGetProfileSuccess() {
        when(repository.findByAuthUserId(anyLong())).thenReturn(Optional.of(userProfile));

        UserProfileResponse response = userService.getProfile(1L);

        assertNotNull(response);
        assertEquals("Test", response.getFirstName());
    }

    @Test
    void testGetProfileNotFound() {
        when(repository.findByAuthUserId(anyLong())).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> {
            userService.getProfile(1L);
        });
    }
}
