package com.aerofleet.drone.controller;

import com.aerofleet.drone.dto.request.CreateMaintenanceRequest;
import com.aerofleet.drone.dto.request.UpdateMaintenanceRequest;
import com.aerofleet.drone.dto.response.ApiResponse;
import com.aerofleet.drone.dto.response.MaintenanceResponse;
import com.aerofleet.drone.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @PreAuthorize("hasRole('ROLE_DRONE_OPERATOR')")
    @PostMapping
    public ResponseEntity<ApiResponse<MaintenanceResponse>> createMaintenance(
            @Valid @RequestBody CreateMaintenanceRequest request) {

        MaintenanceResponse response =
                maintenanceService.createMaintenance(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Maintenance record created successfully",
                        response
                ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<MaintenanceResponse>> updateMaintenance(
            @PathVariable Long id,
            @Valid @RequestBody UpdateMaintenanceRequest request) {

        MaintenanceResponse response =
                maintenanceService.updateMaintenance(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Maintenance updated successfully",
                        response
                ));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MaintenanceResponse>> getMaintenanceById(
            @PathVariable Long id) {

        MaintenanceResponse response =
                maintenanceService.getMaintenanceById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Maintenance fetched successfully",
                        response
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<MaintenanceResponse>>> getAllMaintenances() {

        List<MaintenanceResponse> response =
                maintenanceService.getAllMaintenances();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Maintenance records fetched successfully",
                        response
                ));
    }

    @GetMapping("/drone/{droneId}")
    public ResponseEntity<ApiResponse<List<MaintenanceResponse>>> getMaintenanceByDrone(
            @PathVariable Long droneId) {

        List<MaintenanceResponse> response =
                maintenanceService.getMaintenanceByDrone(droneId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone maintenance records fetched successfully",
                        response
                ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMaintenance(
            @PathVariable Long id) {

        maintenanceService.deleteMaintenance(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Maintenance record deleted successfully",
                        null
                ));
    }
}