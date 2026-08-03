package com.aerofleet.warehouse.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VerifyPackageRequest {

    @NotBlank(message = "Verification remark is required")
    private String verificationRemark;

    @NotNull(message = "Verifier Id is required")
    private Long verifiedBy;
}