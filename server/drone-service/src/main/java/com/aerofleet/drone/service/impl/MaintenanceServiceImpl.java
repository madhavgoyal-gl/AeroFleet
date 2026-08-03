package com.aerofleet.drone.service.impl;

import com.aerofleet.drone.dto.request.CreateMaintenanceRequest;
import com.aerofleet.drone.dto.request.UpdateMaintenanceRequest;
import com.aerofleet.drone.dto.response.MaintenanceResponse;
import com.aerofleet.drone.entity.Drone;
import com.aerofleet.drone.entity.DroneMaintenance;
import com.aerofleet.drone.entity.DroneStatus;
import com.aerofleet.drone.entity.MaintenanceStatus;
import com.aerofleet.drone.exception.ResourceNotFoundException;
import com.aerofleet.drone.repository.DroneMaintenanceRepository;
import com.aerofleet.drone.repository.DroneRepository;
import com.aerofleet.drone.service.MaintenanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MaintenanceServiceImpl implements MaintenanceService {

    private final DroneMaintenanceRepository maintenanceRepository;
    private final DroneRepository droneRepository;

    @Override
    public MaintenanceResponse createMaintenance(CreateMaintenanceRequest request) {

        Drone drone = droneRepository.findById(request.getDroneId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Drone not found."));

        drone.setStatus(DroneStatus.MAINTENANCE);
        droneRepository.save(drone);

        DroneMaintenance maintenance = DroneMaintenance.builder()
                .droneId(request.getDroneId())
                .maintenanceType(request.getMaintenanceType())
                .description(request.getDescription())
                .maintenanceDate(request.getMaintenanceDate())
                .nextMaintenanceDate(request.getNextMaintenanceDate())
                .remarks(request.getRemarks())
                .build();

        maintenance = maintenanceRepository.save(maintenance);

        return mapToResponse(maintenance);
    }

    @Override
    public MaintenanceResponse updateMaintenance(Long id,
                                                 UpdateMaintenanceRequest request) {

        DroneMaintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance record not found."));

        maintenance.setDescription(request.getDescription());
        maintenance.setMaintenanceDate(request.getMaintenanceDate());
        maintenance.setNextMaintenanceDate(request.getNextMaintenanceDate());
        maintenance.setStatus(request.getStatus());
        maintenance.setRemarks(request.getRemarks());

        maintenance = maintenanceRepository.save(maintenance);

        if (maintenance.getStatus() == MaintenanceStatus.COMPLETED) {

            Drone drone = droneRepository.findById(maintenance.getDroneId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Drone not found."));

            drone.setStatus(DroneStatus.AVAILABLE);

            droneRepository.save(drone);
        }

        return mapToResponse(maintenance);
    }

    @Override
    public MaintenanceResponse getMaintenanceById(Long id) {

        DroneMaintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance record not found."));

        return mapToResponse(maintenance);
    }

    @Override
    public List<MaintenanceResponse> getAllMaintenances() {

        return maintenanceRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<MaintenanceResponse> getMaintenanceByDrone(Long droneId) {

        return maintenanceRepository.findByDroneId(droneId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteMaintenance(Long id) {

        DroneMaintenance maintenance = maintenanceRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Maintenance record not found."));

        maintenanceRepository.delete(maintenance);
    }

    private MaintenanceResponse mapToResponse(DroneMaintenance maintenance) {

        return MaintenanceResponse.builder()
                .id(maintenance.getId())
                .droneId(maintenance.getDroneId())
                .maintenanceType(maintenance.getMaintenanceType())
                .description(maintenance.getDescription())
                .maintenanceDate(maintenance.getMaintenanceDate())
                .nextMaintenanceDate(maintenance.getNextMaintenanceDate())
                .status(maintenance.getStatus())
                .remarks(maintenance.getRemarks())
                .createdAt(maintenance.getCreatedAt())
                .updatedAt(maintenance.getUpdatedAt())
                .build();
    }
}