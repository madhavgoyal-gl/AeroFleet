package com.aerofleet.warehouse.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileResponse {

    private Long id;

    private Long authUserId;

    private String firstName;

    private String lastName;

    private String email;

    private String phone;
}