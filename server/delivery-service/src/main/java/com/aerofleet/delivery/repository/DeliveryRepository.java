package com.aerofleet.delivery.repository;

import com.aerofleet.delivery.entity.Delivery;
import com.aerofleet.delivery.entity.DeliveryStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeliveryRepository extends JpaRepository<Delivery, Long> {

    Optional<Delivery> findByDeliveryCode(String deliveryCode);

    boolean existsByDeliveryCode(String deliveryCode);

    List<Delivery> findByCustomerId(Long customerId);

    List<Delivery> findByDroneId(Long droneId);

    List<Delivery> findByWarehouseId(Long warehouseId);

    List<Delivery> findByPackageId(Long packageId);

    List<Delivery> findByDeliveryStatus(DeliveryStatus deliveryStatus);

}