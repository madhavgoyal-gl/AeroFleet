package com.aerofleet.drone.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WarehouseResponse {

    private Long id;

    private String warehouseCode;

    private String warehouseName;

    private String city;

    private String state;

    private String country;
}