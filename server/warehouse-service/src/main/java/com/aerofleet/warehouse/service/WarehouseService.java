package com.aerofleet.warehouse.service;

import com.aerofleet.warehouse.dto.request.CreateWarehouseRequest;
import com.aerofleet.warehouse.dto.request.UpdateWarehouseRequest;
import com.aerofleet.warehouse.dto.response.WarehouseResponse;

import java.util.List;

public interface WarehouseService {

    WarehouseResponse createWarehouse(CreateWarehouseRequest request);

    WarehouseResponse updateWarehouse(Long id, UpdateWarehouseRequest request);

    WarehouseResponse getWarehouseById(Long id);

    List<WarehouseResponse> getAllWarehouses();

    void deleteWarehouse(Long id);

}