package com.aerofleet.delivery.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DroneResponse {

    private Long id;

    private String droneCode;

    private Long operatorId;

    private Double batteryPercentage;

    private String status;

}