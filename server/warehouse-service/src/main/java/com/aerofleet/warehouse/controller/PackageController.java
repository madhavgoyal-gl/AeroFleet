package com.aerofleet.warehouse.controller;

import com.aerofleet.warehouse.dto.request.CreatePackageRequest;
import com.aerofleet.warehouse.dto.request.RejectPackageRequest;
import com.aerofleet.warehouse.dto.request.VerifyPackageRequest;
import com.aerofleet.warehouse.dto.response.ApiResponse;
import com.aerofleet.warehouse.dto.response.PackageResponse;
import com.aerofleet.warehouse.service.PackageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/packages")
@RequiredArgsConstructor
public class PackageController {

    private final PackageService packageService;

    @PreAuthorize("hasRole('CUSTOMER')")
    @PostMapping
    public ResponseEntity<ApiResponse<PackageResponse>> createPackage(
            @Valid @RequestBody CreatePackageRequest request) {

        PackageResponse response = packageService.createPackage(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Package created successfully",
                        response
                ));
    }

    @PreAuthorize("hasRole('WAREHOUSE_MANAGER')")
    @PatchMapping("/{id}/verify")
    public ResponseEntity<ApiResponse<PackageResponse>> verifyPackage(
            @PathVariable Long id,
            @Valid @RequestBody VerifyPackageRequest request) {

        PackageResponse response = packageService.verifyPackage(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Package verified successfully",
                        response
                )
        );
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<PackageResponse>> rejectPackage(
            @PathVariable Long id,
            @Valid @RequestBody RejectPackageRequest request) {

        PackageResponse response = packageService.rejectPackage(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Package rejected successfully",
                        response
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PackageResponse>> getPackageById(
            @PathVariable Long id) {

        PackageResponse response = packageService.getPackageById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Package fetched successfully",
                        response
                )
        );
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<ApiResponse<List<PackageResponse>>> getPackagesByCustomer(
            @PathVariable Long customerId) {

        List<PackageResponse> response =
                packageService.getPackagesByCustomer(customerId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Customer packages fetched successfully",
                        response
                )
        );
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<ApiResponse<List<PackageResponse>>> getPackagesByWarehouse(
            @PathVariable Long warehouseId) {

        List<PackageResponse> response =
                packageService.getPackagesByWarehouse(warehouseId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouse packages fetched successfully",
                        response
                )
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<PackageResponse>>> getAllPackages() {

        List<PackageResponse> response =
                packageService.getAllPackages();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Packages fetched successfully",
                        response
                )
        );
    }
}