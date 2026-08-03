package com.aerofleet.warehouse.service;

import com.aerofleet.warehouse.dto.request.CreatePackageRequest;
import com.aerofleet.warehouse.dto.request.VerifyPackageRequest;
import com.aerofleet.warehouse.dto.request.RejectPackageRequest;
import com.aerofleet.warehouse.dto.response.PackageResponse;

import java.util.List;

public interface PackageService {

    PackageResponse createPackage(CreatePackageRequest request);

    PackageResponse verifyPackage(Long packageId, VerifyPackageRequest request);

    PackageResponse rejectPackage(Long packageId, RejectPackageRequest request);

    PackageResponse getPackageById(Long id);

    List<PackageResponse> getPackagesByCustomer(Long customerId);

    List<PackageResponse> getPackagesByWarehouse(Long warehouseId);

    List<PackageResponse> getAllPackages();

}