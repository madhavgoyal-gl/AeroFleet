package com.aerofleet.delivery.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AssignDroneRequest {

    @NotNull(message = "Drone Id is required")
    private Long droneId;
}