package com.aerofleet.drone.dto.response;

import com.aerofleet.drone.entity.MaintenanceStatus;
import com.aerofleet.drone.entity.MaintenanceType;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MaintenanceResponse {

    private Long id;

    private Long droneId;

    private MaintenanceType maintenanceType;

    private String description;

    private LocalDateTime maintenanceDate;

    private LocalDateTime nextMaintenanceDate;

    private MaintenanceStatus status;

    private String remarks;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}