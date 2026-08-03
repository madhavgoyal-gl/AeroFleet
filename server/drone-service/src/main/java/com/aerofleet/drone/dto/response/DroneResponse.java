package com.aerofleet.drone.dto.response;

import com.aerofleet.drone.entity.DroneStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DroneResponse {

    private Long id;

    private String droneCode;

    private String serialNumber;

    private String model;

    private String manufacturer;

    private Double maxPayload;

    private Double batteryPercentage;

    private Double currentLatitude;

    private Double currentLongitude;

    private Long warehouseId;

    private Long operatorId;

    private DroneStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}