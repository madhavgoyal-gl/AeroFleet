package com.aerofleet.warehouse.service.impl;

import com.aerofleet.warehouse.client.UserServiceClient;
import com.aerofleet.warehouse.dto.request.CreateWarehouseRequest;
import com.aerofleet.warehouse.dto.request.UpdateWarehouseRequest;
import com.aerofleet.warehouse.dto.response.UserProfileResponse;
import com.aerofleet.warehouse.dto.response.WarehouseResponse;
import com.aerofleet.warehouse.entity.Warehouse;
import com.aerofleet.warehouse.exception.BadRequestException;
import com.aerofleet.warehouse.exception.ResourceNotFoundException;
import com.aerofleet.warehouse.repository.WarehouseRepository;
import com.aerofleet.warehouse.service.WarehouseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WarehouseServiceImpl implements WarehouseService {

    private final WarehouseRepository warehouseRepository;
    private final UserServiceClient userServiceClient;

    @Override
    public WarehouseResponse createWarehouse(CreateWarehouseRequest request) {

        if (warehouseRepository.existsByWarehouseCode(request.getWarehouseCode())) {
            throw new BadRequestException("Warehouse code already exists.");
        }

        UserProfileResponse manager = userServiceClient.getUserById(request.getManagerId());

        if(manager == null){
            throw new ResourceNotFoundException("Manager not found.");
        }

        Warehouse warehouse = Warehouse.builder()
                .warehouseCode(request.getWarehouseCode())
                .warehouseName(request.getWarehouseName())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .country(request.getCountry())
                .postalCode(request.getPostalCode())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .managerId(request.getManagerId())
                .managerName(request.getManagerName())
                .managerPhone(request.getManagerPhone())
                .status(request.getStatus())
                .build();

        warehouse = warehouseRepository.save(warehouse);

        return mapToResponse(warehouse);
    }

    @Override
    public WarehouseResponse updateWarehouse(Long id, UpdateWarehouseRequest request) {

        Warehouse warehouse = warehouseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Warehouse not found."));

        warehouse.setWarehouseName(request.getWarehouseName());
        warehouse.setAddress(request.getAddress());
        warehouse.setCity(request.getCity());
        warehouse.setState(request.getState());
        warehouse.setCountry(request.getCountry());
        warehouse.setPostalCode(request.getPostalCode());
        warehouse.setLatitude(request.getLatitude());
        warehouse.setLongitude(request.getLongitude());
        warehouse.setManagerId(request.getManagerId());
        warehouse.setManagerName(request.getManagerName());
        warehouse.setManagerPhone(request.getManagerPhone());
        warehouse.setStatus(request.getStatus());

        warehouse = warehouseRepository.save(warehouse);

        return mapToResponse(warehouse);
    }

    @Override
    public WarehouseResponse getWarehouseById(Long id) {

        Warehouse warehouse = warehouseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Warehouse not found."));

        return mapToResponse(warehouse);
    }

    @Override
    public List<WarehouseResponse> getAllWarehouses() {

        return warehouseRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteWarehouse(Long id) {

        Warehouse warehouse = warehouseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Warehouse not found."));

        warehouseRepository.delete(warehouse);
    }

    private WarehouseResponse mapToResponse(Warehouse warehouse) {

        return WarehouseResponse.builder()
                .id(warehouse.getId())
                .warehouseCode(warehouse.getWarehouseCode())
                .warehouseName(warehouse.getWarehouseName())
                .address(warehouse.getAddress())
                .city(warehouse.getCity())
                .state(warehouse.getState())
                .country(warehouse.getCountry())
                .postalCode(warehouse.getPostalCode())
                .latitude(warehouse.getLatitude())
                .longitude(warehouse.getLongitude())
                .managerId(warehouse.getManagerId())
                .managerName(warehouse.getManagerName())
                .managerPhone(warehouse.getManagerPhone())
                .status(warehouse.getStatus())
                .createdAt(warehouse.getCreatedAt())
                .updatedAt(warehouse.getUpdatedAt())
                .build();
    }
}