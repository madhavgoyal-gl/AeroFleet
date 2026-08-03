package com.aerofleet.warehouse.repository;

import com.aerofleet.warehouse.entity.PackageEntity;
import com.aerofleet.warehouse.entity.PackageStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PackageRepository extends JpaRepository<PackageEntity, Long> {

    Optional<PackageEntity> findByPackageCode(String packageCode);

    boolean existsByPackageCode(String packageCode);

    List<PackageEntity> findByCustomerId(Long customerId);

    List<PackageEntity> findByWarehouseId(Long warehouseId);

    List<PackageEntity> findByStatus(PackageStatus status);

}