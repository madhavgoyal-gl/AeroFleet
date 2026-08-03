package com.aerofleet.drone.dto.request;

import com.aerofleet.drone.entity.DroneStatus;
import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateDroneRequest {

    @NotBlank(message = "Model is required")
    private String model;

    @NotBlank(message = "Manufacturer is required")
    private String manufacturer;

    @NotNull(message = "Maximum payload is required")
    @Positive(message = "Maximum payload must be greater than zero")
    private Double maxPayload;

    @NotNull(message = "Current latitude is required")
    private Double currentLatitude;

    @NotNull(message = "Current longitude is required")
    private Double currentLongitude;

    @NotNull(message = "Warehouse Id is required")
    private Long warehouseId;

    @NotNull(message = "Operator Id is required")
    private Long operatorId;

    @NotNull(message = "Drone status is required")
    private DroneStatus status;
}