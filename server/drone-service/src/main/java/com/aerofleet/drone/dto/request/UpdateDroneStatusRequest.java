package com.aerofleet.drone.dto.request;

import com.aerofleet.drone.entity.DroneStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateDroneStatusRequest {

    @NotNull(message = "Drone status is required")
    private DroneStatus status;
}