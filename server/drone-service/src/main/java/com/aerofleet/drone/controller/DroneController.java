package com.aerofleet.drone.controller;

import com.aerofleet.drone.dto.request.CreateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateBatteryRequest;
import com.aerofleet.drone.dto.request.UpdateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateDroneStatusRequest;
import com.aerofleet.drone.dto.response.ApiResponse;
import com.aerofleet.drone.dto.response.DroneResponse;
import com.aerofleet.drone.service.DroneService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/drones")
@RequiredArgsConstructor
public class DroneController {

    private final DroneService droneService;

    @PreAuthorize("hasRole('ROLE_DRONE_OPERATOR')")
    @PostMapping
    public ResponseEntity<ApiResponse<DroneResponse>> createDrone(
            @Valid @RequestBody CreateDroneRequest request) {

        DroneResponse response = droneService.createDrone(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Drone created successfully",
                        response
                ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DroneResponse>> updateDrone(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDroneRequest request) {

        DroneResponse response = droneService.updateDrone(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone updated successfully",
                        response
                ));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<DroneResponse>> updateDroneStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDroneStatusRequest request) {

        DroneResponse response =
                droneService.updateDroneStatus(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone status updated successfully",
                        response
                ));
    }

    @PatchMapping("/{id}/battery")
    public ResponseEntity<ApiResponse<DroneResponse>> updateBattery(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBatteryRequest request) {

        DroneResponse response =
                droneService.updateBattery(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Battery updated successfully",
                        response
                ));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DroneResponse>> getDroneById(
            @PathVariable Long id) {

        DroneResponse response =
                droneService.getDroneById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone fetched successfully",
                        response
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DroneResponse>>> getAllDrones() {

        List<DroneResponse> response =
                droneService.getAllDrones();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drones fetched successfully",
                        response
                ));
    }

    @GetMapping("/available")
    public ResponseEntity<ApiResponse<List<DroneResponse>>> getAvailableDrones() {

        List<DroneResponse> response =
                droneService.getAvailableDrones();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Available drones fetched successfully",
                        response
                ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDrone(
            @PathVariable Long id) {

        droneService.deleteDrone(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone deleted successfully",
                        null
                ));
    }
}