package com.aerofleet.warehouse.dto.request;

import com.aerofleet.warehouse.entity.PackageType;
import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreatePackageRequest {

    @NotBlank(message = "Package code is required")
    private String packageCode;

    @NotNull(message = "Customer Id is required")
    private Long customerId;

    @NotNull(message = "Warehouse Id is required")
    private Long warehouseId;

    @NotBlank(message = "Receiver name is required")
    private String receiverName;

    @NotBlank(message = "Receiver phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be 10 digits")
    private String receiverPhone;

    @NotBlank(message = "Pickup address is required")
    private String pickupAddress;

    @NotBlank(message = "Delivery address is required")
    private String deliveryAddress;

    @NotNull(message = "Weight is required")
    private Double weight;

    @NotNull(message = "Length is required")
    private Double length;

    @NotNull(message = "Width is required")
    private Double width;

    @NotNull(message = "Height is required")
    private Double height;

    @NotNull(message = "Package type is required")
    private PackageType packageType;
}