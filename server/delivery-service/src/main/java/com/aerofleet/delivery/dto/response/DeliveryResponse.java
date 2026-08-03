package com.aerofleet.delivery.dto.response;

import com.aerofleet.delivery.entity.DeliveryStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliveryResponse {

    private Long id;

    private String deliveryCode;

    private Long packageId;

    private Long customerId;

    private Long droneId;

    private Long warehouseId;

    private String deliveryAddress;

    private Double deliveryLatitude;

    private Double deliveryLongitude;

    private Double estimatedDistance;

    private Integer estimatedTime;

    private DeliveryStatus deliveryStatus;

    private LocalDateTime assignedAt;

    private LocalDateTime pickedUpAt;

    private LocalDateTime deliveredAt;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}