package com.aerofleet.drone.dto.request;

import com.aerofleet.drone.entity.MaintenanceStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateMaintenanceRequest {

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Maintenance date is required")
    private LocalDateTime maintenanceDate;

    @NotNull(message = "Next maintenance date is required")
    private LocalDateTime nextMaintenanceDate;

    @NotNull(message = "Maintenance status is required")
    private MaintenanceStatus status;

    private String remarks;
}