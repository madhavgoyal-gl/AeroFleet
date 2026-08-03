package com.aerofleet.delivery.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {

    private Long id;

    private Long authUserId;

    private String firstName;

    private String lastName;

    private String email;

    private String phone;

}