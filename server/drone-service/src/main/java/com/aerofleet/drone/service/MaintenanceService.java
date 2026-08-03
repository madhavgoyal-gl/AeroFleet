package com.aerofleet.drone.service;

import com.aerofleet.drone.dto.request.CreateMaintenanceRequest;
import com.aerofleet.drone.dto.request.UpdateMaintenanceRequest;
import com.aerofleet.drone.dto.response.MaintenanceResponse;

import java.util.List;

public interface MaintenanceService {

    MaintenanceResponse createMaintenance(CreateMaintenanceRequest request);

    MaintenanceResponse updateMaintenance(Long id, UpdateMaintenanceRequest request);

    MaintenanceResponse getMaintenanceById(Long id);

    List<MaintenanceResponse> getAllMaintenances();

    List<MaintenanceResponse> getMaintenanceByDrone(Long droneId);

    void deleteMaintenance(Long id);
}