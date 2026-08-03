package com.aerofleet.warehouse.dto.response;

import com.aerofleet.warehouse.entity.PackageStatus;
import com.aerofleet.warehouse.entity.PackageType;
import lombok.*;

import java.time.LocalDateTime;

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

    private String receiverName;

    private String receiverPhone;

    private String pickupAddress;

    private String deliveryAddress;

    private Double weight;

    private Double length;

    private Double width;

    private Double height;

    private PackageType packageType;

    private PackageStatus status;

    private String verificationRemark;

    private Long verifiedBy;

    private LocalDateTime verifiedAt;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}