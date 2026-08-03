package com.aerofleet.warehouse.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RejectPackageRequest {

    @NotBlank(message = "Rejection reason is required")
    private String rejectionReason;

    @NotNull(message = "Rejected By is required")
    private Long rejectedBy;

}