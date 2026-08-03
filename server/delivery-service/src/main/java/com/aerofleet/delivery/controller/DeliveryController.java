package com.aerofleet.delivery.controller;

import com.aerofleet.delivery.dto.request.AssignDroneRequest;
import com.aerofleet.delivery.dto.request.CreateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryStatusRequest;
import com.aerofleet.delivery.dto.response.ApiResponse;
import com.aerofleet.delivery.dto.response.DeliveryResponse;
import com.aerofleet.delivery.service.DeliveryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/deliveries")
@RequiredArgsConstructor
public class DeliveryController {

    private final DeliveryService deliveryService;

    @PostMapping
    public ResponseEntity<ApiResponse<DeliveryResponse>> createDelivery(
            @Valid @RequestBody CreateDeliveryRequest request) {

        DeliveryResponse response = deliveryService.createDelivery(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Delivery created successfully.",
                        response
                ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DeliveryResponse>> updateDelivery(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDeliveryRequest request) {

        DeliveryResponse response =
                deliveryService.updateDelivery(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Delivery updated successfully.",
                        response
                ));
    }

    @PatchMapping("/{id}/assign-drone")
    public ResponseEntity<ApiResponse<DeliveryResponse>> assignDrone(
            @PathVariable Long id,
            @Valid @RequestBody AssignDroneRequest request) {

        DeliveryResponse response =
                deliveryService.assignDrone(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone assigned successfully.",
                        response
                ));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<DeliveryResponse>> updateDeliveryStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDeliveryStatusRequest request) {

        DeliveryResponse response =
                deliveryService.updateDeliveryStatus(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Delivery status updated successfully.",
                        response
                ));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DeliveryResponse>> getDeliveryById(
            @PathVariable Long id) {

        DeliveryResponse response =
                deliveryService.getDeliveryById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Delivery fetched successfully.",
                        response
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DeliveryResponse>>> getAllDeliveries() {

        List<DeliveryResponse> response =
                deliveryService.getAllDeliveries();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Deliveries fetched successfully.",
                        response
                ));
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<ApiResponse<List<DeliveryResponse>>> getCustomerDeliveries(
            @PathVariable Long customerId) {

        List<DeliveryResponse> response =
                deliveryService.getCustomerDeliveries(customerId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Customer deliveries fetched successfully.",
                        response
                ));
    }

    @GetMapping("/drone/{droneId}")
    public ResponseEntity<ApiResponse<List<DeliveryResponse>>> getDroneDeliveries(
            @PathVariable Long droneId) {

        List<DeliveryResponse> response =
                deliveryService.getDroneDeliveries(droneId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Drone deliveries fetched successfully.",
                        response
                ));
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<ApiResponse<List<DeliveryResponse>>> getWarehouseDeliveries(
            @PathVariable Long warehouseId) {

        List<DeliveryResponse> response =
                deliveryService.getWarehouseDeliveries(warehouseId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouse deliveries fetched successfully.",
                        response
                ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDelivery(
            @PathVariable Long id) {

        deliveryService.deleteDelivery(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Delivery deleted successfully.",
                        null
                ));
    }
}