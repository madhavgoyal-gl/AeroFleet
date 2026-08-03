package com.aerofleet.drone.repository;

import com.aerofleet.drone.entity.Drone;
import com.aerofleet.drone.entity.DroneStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DroneRepository extends JpaRepository<Drone, Long> {

    Optional<Drone> findByDroneCode(String droneCode);

    boolean existsByDroneCode(String droneCode);

    Optional<Drone> findBySerialNumber(String serialNumber);

    boolean existsBySerialNumber(String serialNumber);

    List<Drone> findByWarehouseId(Long warehouseId);

    List<Drone> findByOperatorId(Long operatorId);

    List<Drone> findByStatus(DroneStatus status);
}