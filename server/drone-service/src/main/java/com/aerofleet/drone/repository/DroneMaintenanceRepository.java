package com.aerofleet.drone.repository;

import com.aerofleet.drone.entity.DroneMaintenance;
import com.aerofleet.drone.entity.MaintenanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DroneMaintenanceRepository extends JpaRepository<DroneMaintenance, Long> {

    List<DroneMaintenance> findByDroneId(Long droneId);

    List<DroneMaintenance> findByStatus(MaintenanceStatus status);
}