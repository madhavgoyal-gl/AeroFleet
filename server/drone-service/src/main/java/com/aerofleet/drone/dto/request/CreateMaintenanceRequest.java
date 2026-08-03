package com.aerofleet.drone.dto.request;

import com.aerofleet.drone.entity.MaintenanceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateMaintenanceRequest {

    @NotNull(message = "Drone Id is required")
    private Long droneId;

    @NotNull(message = "Maintenance type is required")
    private MaintenanceType maintenanceType;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Maintenance date is required")
    private LocalDateTime maintenanceDate;

    @NotNull(message = "Next maintenance date is required")
    private LocalDateTime nextMaintenanceDate;

    private String remarks;
}