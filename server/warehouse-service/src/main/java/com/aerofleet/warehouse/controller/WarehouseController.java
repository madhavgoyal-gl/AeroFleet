package com.aerofleet.warehouse.controller;

import com.aerofleet.warehouse.dto.request.CreateWarehouseRequest;
import com.aerofleet.warehouse.dto.request.UpdateWarehouseRequest;
import com.aerofleet.warehouse.dto.response.ApiResponse;
import com.aerofleet.warehouse.dto.response.WarehouseResponse;
import com.aerofleet.warehouse.service.WarehouseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/warehouses")
@RequiredArgsConstructor
public class WarehouseController {

    private final WarehouseService warehouseService;

    @PreAuthorize("hasRole('ROLE_WAREHOUSE_MANAGER') or hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<ApiResponse<WarehouseResponse>> createWarehouse(
            @Valid @RequestBody CreateWarehouseRequest request) {

        WarehouseResponse response = warehouseService.createWarehouse(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Warehouse created successfully",
                        response
                ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<WarehouseResponse>> updateWarehouse(
            @PathVariable Long id,
            @Valid @RequestBody UpdateWarehouseRequest request) {

        WarehouseResponse response =
                warehouseService.updateWarehouse(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouse updated successfully",
                        response
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<WarehouseResponse>> getWarehouseById(
            @PathVariable Long id) {

        WarehouseResponse response =
                warehouseService.getWarehouseById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouse fetched successfully",
                        response
                )
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<WarehouseResponse>>> getAllWarehouses() {

        List<WarehouseResponse> response =
                warehouseService.getAllWarehouses();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouses fetched successfully",
                        response
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteWarehouse(
            @PathVariable Long id) {

        warehouseService.deleteWarehouse(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Warehouse deleted successfully",
                        null
                )
        );
    }
}