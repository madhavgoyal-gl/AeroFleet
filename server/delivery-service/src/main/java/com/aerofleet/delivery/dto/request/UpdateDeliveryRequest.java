package com.aerofleet.delivery.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateDeliveryRequest {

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