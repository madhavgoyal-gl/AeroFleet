package com.aerofleet.warehouse.service.impl;

import com.aerofleet.warehouse.client.UserServiceClient;
import com.aerofleet.warehouse.dto.request.CreatePackageRequest;
import com.aerofleet.warehouse.dto.request.RejectPackageRequest;
import com.aerofleet.warehouse.dto.request.VerifyPackageRequest;
import com.aerofleet.warehouse.dto.response.PackageResponse;
import com.aerofleet.warehouse.dto.response.UserProfileResponse;
import com.aerofleet.warehouse.entity.PackageEntity;
import com.aerofleet.warehouse.entity.PackageStatus;
import com.aerofleet.warehouse.exception.BadRequestException;
import com.aerofleet.warehouse.exception.ResourceNotFoundException;
import com.aerofleet.warehouse.repository.PackageRepository;
import com.aerofleet.warehouse.repository.WarehouseRepository;
import com.aerofleet.warehouse.service.PackageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PackageServiceImpl implements PackageService {

    private final PackageRepository packageRepository;
    private final WarehouseRepository warehouseRepository;
    private final UserServiceClient userServiceClient;

    @Override
    public PackageResponse createPackage(CreatePackageRequest request) {

        if (packageRepository.existsByPackageCode(request.getPackageCode())) {
            throw new BadRequestException("Package code already exists.");
        }

        warehouseRepository.findById(request.getWarehouseId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Warehouse not found."));

        UserProfileResponse customer =
                userServiceClient.getUserById(request.getCustomerId());

        if (customer == null) {
            throw new ResourceNotFoundException("Customer not found.");
        }

        PackageEntity pkg = PackageEntity.builder()
                .packageCode(request.getPackageCode())
                .customerId(request.getCustomerId())
                .warehouseId(request.getWarehouseId())
                .receiverName(request.getReceiverName())
                .receiverPhone(request.getReceiverPhone())
                .pickupAddress(request.getPickupAddress())
                .deliveryAddress(request.getDeliveryAddress())
                .weight(request.getWeight())
                .length(request.getLength())
                .width(request.getWidth())
                .height(request.getHeight())
                .packageType(request.getPackageType())
                .status(PackageStatus.CREATED)
                .build();

        pkg = packageRepository.save(pkg);

        return mapToResponse(pkg);
    }

    @Override
    public PackageResponse verifyPackage(Long packageId,
                                         VerifyPackageRequest request) {

        PackageEntity pkg = packageRepository.findById(packageId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Package not found."));

        if (pkg.getStatus() != PackageStatus.CREATED) {
            throw new BadRequestException("Package cannot be verified.");
        }

        pkg.setStatus(PackageStatus.VERIFIED);
        pkg.setVerificationRemark(request.getVerificationRemark());
        pkg.setVerifiedBy(request.getVerifiedBy());
        pkg.setVerifiedAt(LocalDateTime.now());

        pkg = packageRepository.save(pkg);

        return mapToResponse(pkg);
    }

    @Override
    public PackageResponse rejectPackage(Long packageId,
                                         RejectPackageRequest request) {

        PackageEntity pkg = packageRepository.findById(packageId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Package not found."));

        if (pkg.getStatus() != PackageStatus.CREATED) {
            throw new BadRequestException("Package cannot be rejected.");
        }

        pkg.setStatus(PackageStatus.REJECTED);
        pkg.setVerificationRemark(request.getRejectionReason());
        pkg.setVerifiedBy(request.getRejectedBy());
        pkg.setVerifiedAt(LocalDateTime.now());

        pkg = packageRepository.save(pkg);

        return mapToResponse(pkg);
    }

    @Override
    public PackageResponse getPackageById(Long id) {

        PackageEntity pkg = packageRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Package not found."));

        return mapToResponse(pkg);
    }

    @Override
    public List<PackageResponse> getPackagesByCustomer(Long customerId) {

        return packageRepository.findByCustomerId(customerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<PackageResponse> getPackagesByWarehouse(Long warehouseId) {

        return packageRepository.findByWarehouseId(warehouseId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<PackageResponse> getAllPackages() {

        return packageRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private PackageResponse mapToResponse(PackageEntity pkg) {

        return PackageResponse.builder()
                .id(pkg.getId())
                .packageCode(pkg.getPackageCode())
                .customerId(pkg.getCustomerId())
                .warehouseId(pkg.getWarehouseId())
                .receiverName(pkg.getReceiverName())
                .receiverPhone(pkg.getReceiverPhone())
                .pickupAddress(pkg.getPickupAddress())
                .deliveryAddress(pkg.getDeliveryAddress())
                .weight(pkg.getWeight())
                .length(pkg.getLength())
                .width(pkg.getWidth())
                .height(pkg.getHeight())
                .packageType(pkg.getPackageType())
                .status(pkg.getStatus())
                .verificationRemark(pkg.getVerificationRemark())
                .verifiedBy(pkg.getVerifiedBy())
                .verifiedAt(pkg.getVerifiedAt())
                .createdAt(pkg.getCreatedAt())
                .updatedAt(pkg.getUpdatedAt())
                .build();
    }
}