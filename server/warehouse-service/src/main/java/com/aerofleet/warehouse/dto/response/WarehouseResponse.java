package com.aerofleet.warehouse.dto.response;

import com.aerofleet.warehouse.entity.WarehouseStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WarehouseResponse {

    private Long id;

    private String warehouseCode;

    private String warehouseName;

    private String address;

    private String city;

    private String state;

    private String country;

    private String postalCode;

    private Double latitude;

    private Double longitude;

    private Long managerId;

    private String managerName;

    private String managerPhone;

    private WarehouseStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}