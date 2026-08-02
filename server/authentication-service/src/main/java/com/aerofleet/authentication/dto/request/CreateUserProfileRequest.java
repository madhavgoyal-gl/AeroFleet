package com.aerofleet.authentication.dto.request;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateUserProfileRequest {

    private Long authUserId;

    private String firstName;

    private String lastName;

    private String email;

    private String phone;

    private String profileImage;

    private String address;

    private String city;

    private String state;

    private String country;

    private String postalCode;

}