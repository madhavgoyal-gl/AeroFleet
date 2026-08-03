package com.aerofleet.drone.service.impl;

import com.aerofleet.drone.client.UserServiceClient;
import com.aerofleet.drone.client.WarehouseServiceClient;
import com.aerofleet.drone.dto.request.CreateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateBatteryRequest;
import com.aerofleet.drone.dto.request.UpdateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateDroneStatusRequest;
import com.aerofleet.drone.dto.response.DroneResponse;
import com.aerofleet.drone.entity.Drone;
import com.aerofleet.drone.entity.DroneStatus;
import com.aerofleet.drone.exception.BadRequestException;
import com.aerofleet.drone.exception.ResourceNotFoundException;
import com.aerofleet.drone.repository.DroneRepository;
import com.aerofleet.drone.service.DroneService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DroneServiceImpl implements DroneService {

    private final DroneRepository droneRepository;
    private final WarehouseServiceClient warehouseServiceClient;

    private final UserServiceClient userServiceClient;

    @Override
    public DroneResponse createDrone(CreateDroneRequest request) {

        if (droneRepository.existsByDroneCode(request.getDroneCode())) {
            throw new BadRequestException("Drone code already exists.");
        }

        if (droneRepository.existsBySerialNumber(request.getSerialNumber())) {
            throw new BadRequestException("Serial number already exists.");
        }

        warehouseServiceClient.getWarehouseById(request.getWarehouseId());

        userServiceClient.getUserById(request.getOperatorId());

        Drone drone = Drone.builder()
                .droneCode(request.getDroneCode())
                .serialNumber(request.getSerialNumber())
                .model(request.getModel())
                .manufacturer(request.getManufacturer())
                .maxPayload(request.getMaxPayload())
                .batteryPercentage(100.0)
                .currentLatitude(request.getCurrentLatitude())
                .currentLongitude(request.getCurrentLongitude())
                .warehouseId(request.getWarehouseId())
                .operatorId(request.getOperatorId())
                .status(
                        request.getStatus() != null
                                ? request.getStatus()
                                : DroneStatus.AVAILABLE
                )
                .build();

        drone = droneRepository.save(drone);

        return mapToResponse(drone);
    }

    private DroneResponse mapToResponse(Drone drone) {

        return DroneResponse.builder()
                .id(drone.getId())
                .droneCode(drone.getDroneCode())
                .serialNumber(drone.getSerialNumber())
                .model(drone.getModel())
                .manufacturer(drone.getManufacturer())
                .maxPayload(drone.getMaxPayload())
                .batteryPercentage(drone.getBatteryPercentage())
                .currentLatitude(drone.getCurrentLatitude())
                .currentLongitude(drone.getCurrentLongitude())
                .warehouseId(drone.getWarehouseId())
                .operatorId(drone.getOperatorId())
                .status(drone.getStatus())
                .createdAt(drone.getCreatedAt())
                .updatedAt(drone.getUpdatedAt())
                .build();
    }

    @Override
    public DroneResponse updateDrone(Long id, UpdateDroneRequest request) {

        Drone drone = droneRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        drone.setModel(request.getModel());
        drone.setManufacturer(request.getManufacturer());
        drone.setMaxPayload(request.getMaxPayload());
        drone.setCurrentLatitude(request.getCurrentLatitude());
        drone.setCurrentLongitude(request.getCurrentLongitude());
        drone.setWarehouseId(request.getWarehouseId());
        drone.setOperatorId(request.getOperatorId());
        drone.setStatus(request.getStatus());

        drone = droneRepository.save(drone);

        return mapToResponse(drone);
    }

    @Override
    public DroneResponse updateDroneStatus(Long id,
                                           UpdateDroneStatusRequest request) {

        Drone drone = droneRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        drone.setStatus(request.getStatus());

        drone = droneRepository.save(drone);

        return mapToResponse(drone);
    }

    @Override
    public DroneResponse updateBattery(Long id,
                                       UpdateBatteryRequest request) {

        Drone drone = droneRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        drone.setBatteryPercentage(request.getBatteryPercentage());

    /*
        Optional Business Logic

        if (request.getBatteryPercentage() < 20) {
            drone.setStatus(DroneStatus.CHARGING);
        }
    */

        drone = droneRepository.save(drone);

        return mapToResponse(drone);
    }

    @Override
    public DroneResponse getDroneById(Long id) {

        Drone drone = droneRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        return mapToResponse(drone);
    }

    @Override
    public List<DroneResponse> getAllDrones() {

        return droneRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<DroneResponse> getAvailableDrones() {

        return droneRepository.findByStatus(DroneStatus.AVAILABLE)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteDrone(Long id) {

        Drone drone = droneRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        droneRepository.delete(drone);
    }
}