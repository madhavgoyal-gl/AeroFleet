package com.aerofleet.drone.service;

import com.aerofleet.drone.dto.request.CreateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateBatteryRequest;
import com.aerofleet.drone.dto.request.UpdateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateDroneStatusRequest;
import com.aerofleet.drone.dto.response.DroneResponse;

import java.util.List;

public interface DroneService {

    DroneResponse createDrone(CreateDroneRequest request);

    DroneResponse updateDrone(Long id, UpdateDroneRequest request);

    DroneResponse updateDroneStatus(Long id, UpdateDroneStatusRequest request);

    DroneResponse updateBattery(Long id, UpdateBatteryRequest request);

    DroneResponse getDroneById(Long id);

    List<DroneResponse> getAllDrones();

    List<DroneResponse> getAvailableDrones();

    void deleteDrone(Long id);
}