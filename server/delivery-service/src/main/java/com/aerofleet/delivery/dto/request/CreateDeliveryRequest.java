package com.aerofleet.delivery.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateDeliveryRequest {

    @NotNull(message = "Package Id is required")
    private Long packageId;

    @NotNull(message = "Customer Id is required")
    private Long customerId;

    @NotNull(message = "Warehouse Id is required")
    private Long warehouseId;

    @NotBlank(message = "Delivery address is required")
    private String deliveryAddress;

    @NotNull(message = "Delivery latitude is required")
    private Double deliveryLatitude;

    @NotNull(message = "Delivery longitude is required")
    private Double deliveryLongitude;

    @NotNull(message = "Estimated distance is required")
    @Positive
    private Double estimatedDistance;

    @NotNull(message = "Estimated time is required")
    @Positive
    private Integer estimatedTime;
}