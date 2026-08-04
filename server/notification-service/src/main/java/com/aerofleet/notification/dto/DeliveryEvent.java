package com.aerofleet.notification.dto;

import lombok.*;

import java.time.LocalDateTime;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliveryEvent {

    private String eventType;

    private Long deliveryId;

    private String deliveryCode;

    private Long customerId;

    private String customerName;

    private String customerEmail;

    private Long droneId;

    private String status;

    private LocalDateTime eventTime;

}