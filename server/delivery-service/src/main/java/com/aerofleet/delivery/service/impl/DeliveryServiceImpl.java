package com.aerofleet.delivery.service.impl;

import com.aerofleet.delivery.client.DroneServiceClient;
import com.aerofleet.delivery.client.UserServiceClient;
import com.aerofleet.delivery.client.WarehouseServiceClient;
import com.aerofleet.delivery.dto.DeliveryEvent;
import com.aerofleet.delivery.dto.request.AssignDroneRequest;
import com.aerofleet.delivery.dto.request.CreateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryStatusRequest;
import com.aerofleet.delivery.dto.response.*;
import com.aerofleet.delivery.entity.Delivery;
import com.aerofleet.delivery.entity.DeliveryStatus;
import com.aerofleet.delivery.exception.BadRequestException;
import com.aerofleet.delivery.exception.ResourceNotFoundException;
import com.aerofleet.delivery.publisher.DeliveryEventPublisher;
import com.aerofleet.delivery.repository.DeliveryRepository;
import com.aerofleet.delivery.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DeliveryServiceImpl implements DeliveryService {

    private final DeliveryRepository deliveryRepository;

    private final UserServiceClient userServiceClient;

    private final WarehouseServiceClient warehouseServiceClient;

    private final DroneServiceClient droneServiceClient;

    private final DeliveryEventPublisher deliveryEventPublisher;

    @Override
    public DeliveryResponse createDelivery(CreateDeliveryRequest request) {

        ApiResponse<UserResponse> customerResponse =
                userServiceClient.getUserById(request.getCustomerId());

        UserResponse customer = customerResponse.getData();

        ApiResponse<WarehouseResponse> warehouseResponse =
                warehouseServiceClient.getWarehouseById(request.getWarehouseId());

        WarehouseResponse warehouse = warehouseResponse.getData();

        ApiResponse<PackageResponse> response =
                warehouseServiceClient.getPackageById(request.getPackageId());

        PackageResponse packageResponse = response.getData();

        if (!packageResponse.getCustomerId().equals(request.getCustomerId())) {
            throw new BadRequestException("Package does not belong to the customer.");
        }

        if (!packageResponse.getWarehouseId().equals(request.getWarehouseId())) {
            throw new BadRequestException("Package does not belong to the warehouse.");
        }

        if (!packageResponse.getStatus().equalsIgnoreCase("VERIFIED")) {
            throw new BadRequestException("Package is not verified.");
        }

        Delivery delivery = Delivery.builder()
                .deliveryCode("DEL-" + UUID.randomUUID().toString().substring(0,8).toUpperCase())
                .packageId(request.getPackageId())
                .customerId(request.getCustomerId())
                .warehouseId(request.getWarehouseId())
                .deliveryAddress(request.getDeliveryAddress())
                .deliveryLatitude(request.getDeliveryLatitude())
                .deliveryLongitude(request.getDeliveryLongitude())
                .estimatedDistance(request.getEstimatedDistance())
                .estimatedTime(request.getEstimatedTime())
                .deliveryStatus(DeliveryStatus.PENDING)
                .build();

        delivery = deliveryRepository.save(delivery);

        deliveryEventPublisher.publish(
                buildDeliveryEvent("DELIVERY_CREATED", delivery)
        );

        return mapToResponse(delivery);
    }

    private DeliveryResponse mapToResponse(Delivery delivery){

        return DeliveryResponse.builder()
                .id(delivery.getId())
                .deliveryCode(delivery.getDeliveryCode())
                .packageId(delivery.getPackageId())
                .customerId(delivery.getCustomerId())
                .droneId(delivery.getDroneId())
                .warehouseId(delivery.getWarehouseId())
                .deliveryAddress(delivery.getDeliveryAddress())
                .deliveryLatitude(delivery.getDeliveryLatitude())
                .deliveryLongitude(delivery.getDeliveryLongitude())
                .estimatedDistance(delivery.getEstimatedDistance())
                .estimatedTime(delivery.getEstimatedTime())
                .deliveryStatus(delivery.getDeliveryStatus())
                .assignedAt(delivery.getAssignedAt())
                .pickedUpAt(delivery.getPickedUpAt())
                .deliveredAt(delivery.getDeliveredAt())
                .createdAt(delivery.getCreatedAt())
                .updatedAt(delivery.getUpdatedAt())
                .build();
    }

    @Override
    public DeliveryResponse updateDelivery(Long id,
                                           UpdateDeliveryRequest request) {

        Delivery delivery = deliveryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Delivery not found."));

        if (delivery.getDeliveryStatus() == DeliveryStatus.DELIVERED) {
            throw new BadRequestException("Delivered order cannot be updated.");
        }

        delivery.setDeliveryAddress(request.getDeliveryAddress());
        delivery.setDeliveryLatitude(request.getDeliveryLatitude());
        delivery.setDeliveryLongitude(request.getDeliveryLongitude());
        delivery.setEstimatedDistance(request.getEstimatedDistance());
        delivery.setEstimatedTime(request.getEstimatedTime());

        delivery = deliveryRepository.save(delivery);

        return mapToResponse(delivery);
    }

    @Override
    public DeliveryResponse assignDrone(Long deliveryId,
                                        AssignDroneRequest request) {

        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Delivery not found."));

        if (delivery.getDroneId() != null) {
            throw new BadRequestException("Drone already assigned.");
        }

        ApiResponse<DroneResponse> response =
                droneServiceClient.getDroneById(request.getDroneId());
        DroneResponse drone = response.getData();

        if (!drone.getStatus().equalsIgnoreCase("AVAILABLE")) {
            throw new BadRequestException("Drone is not available.");
        }

        if (drone.getBatteryPercentage() < 30) {
            throw new BadRequestException("Drone battery is too low.");
        }

        delivery.setDroneId(request.getDroneId());
        delivery.setDeliveryStatus(DeliveryStatus.DRONE_ASSIGNED);
        delivery.setAssignedAt(LocalDateTime.now());

        delivery = deliveryRepository.save(delivery);

        deliveryEventPublisher.publish(
                buildDeliveryEvent("DRONE_ASSIGNED", delivery)
        );

        return mapToResponse(delivery);
    }

    @Override
    public DeliveryResponse updateDeliveryStatus(Long deliveryId,
                                                 UpdateDeliveryStatusRequest request) {

        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Delivery not found."));

        DeliveryStatus currentStatus = delivery.getDeliveryStatus();
        DeliveryStatus newStatus = request.getDeliveryStatus();

        switch (currentStatus) {

            case PENDING:
                if (newStatus != DeliveryStatus.DRONE_ASSIGNED &&
                        newStatus != DeliveryStatus.CANCELLED) {
                    throw new BadRequestException("Invalid delivery status transition.");
                }
                break;

            case DRONE_ASSIGNED:
                if (newStatus != DeliveryStatus.PICKED_UP &&
                        newStatus != DeliveryStatus.CANCELLED) {
                    throw new BadRequestException("Invalid delivery status transition.");
                }
                break;

            case PICKED_UP:
                if (newStatus != DeliveryStatus.IN_TRANSIT) {
                    throw new BadRequestException("Invalid delivery status transition.");
                }
                break;

            case IN_TRANSIT:
                if (newStatus != DeliveryStatus.DELIVERED &&
                        newStatus != DeliveryStatus.FAILED) {
                    throw new BadRequestException("Invalid delivery status transition.");
                }
                break;

            default:
                throw new BadRequestException("Delivery status cannot be updated.");
        }

        // Update status
        delivery.setDeliveryStatus(newStatus);

        // Set timestamps based on NEW status
        if (newStatus == DeliveryStatus.DRONE_ASSIGNED) {
            delivery.setAssignedAt(LocalDateTime.now());
        }

        if (newStatus == DeliveryStatus.PICKED_UP) {
            delivery.setPickedUpAt(LocalDateTime.now());
        }

        if (newStatus == DeliveryStatus.DELIVERED) {
            delivery.setDeliveredAt(LocalDateTime.now());
        }

        delivery = deliveryRepository.save(delivery);

        if (newStatus == DeliveryStatus.DELIVERED) {

            deliveryEventPublisher.publish(
                    buildDeliveryEvent("DELIVERY_COMPLETED", delivery)
            );
        }

        return mapToResponse(delivery);
    }

    @Override
    public DeliveryResponse getDeliveryById(Long id) {

        Delivery delivery = deliveryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Delivery not found."));

        return mapToResponse(delivery);
    }

    @Override
    public List<DeliveryResponse> getAllDeliveries() {

        return deliveryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<DeliveryResponse> getCustomerDeliveries(Long customerId) {

        return deliveryRepository.findByCustomerId(customerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<DeliveryResponse> getDroneDeliveries(Long droneId) {

        return deliveryRepository.findByDroneId(droneId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<DeliveryResponse> getWarehouseDeliveries(Long warehouseId) {

        return deliveryRepository.findByWarehouseId(warehouseId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteDelivery(Long id) {

        Delivery delivery = deliveryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Delivery not found."));

        if (delivery.getDeliveryStatus() == DeliveryStatus.IN_TRANSIT ||
                delivery.getDeliveryStatus() == DeliveryStatus.DELIVERED) {

            throw new BadRequestException(
                    "Cannot delete an active or completed delivery.");
        }

        deliveryRepository.delete(delivery);
    }

    private UserResponse getCustomer(Long customerId) {

        ApiResponse<UserResponse> response =
                userServiceClient.getUserById(customerId);

        return response.getData();
    }

    private DeliveryEvent buildDeliveryEvent(
            String eventType,
            Delivery delivery) {

        UserResponse user = getCustomer(delivery.getCustomerId());

        return DeliveryEvent.builder()
                .eventType(eventType)
                .deliveryId(delivery.getId())
                .deliveryCode(delivery.getDeliveryCode())
                .customerId(user.getId())
                .customerName(user.getFirstName() + " " + user.getLastName())
                .customerEmail(user.getEmail())
                .droneId(delivery.getDroneId())
                .status(delivery.getDeliveryStatus().name())
                .eventTime(LocalDateTime.now())
                .build();
    }
}