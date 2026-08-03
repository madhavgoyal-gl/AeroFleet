package com.aerofleet.delivery.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PackageResponse {

    private Long id;

    private String packageCode;

    private Long customerId;

    private Long warehouseId;

    private String status;

}