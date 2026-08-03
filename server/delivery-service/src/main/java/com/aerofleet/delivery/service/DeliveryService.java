package com.aerofleet.delivery.service;

import com.aerofleet.delivery.dto.request.AssignDroneRequest;
import com.aerofleet.delivery.dto.request.CreateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryStatusRequest;
import com.aerofleet.delivery.dto.response.DeliveryResponse;

import java.util.List;

public interface DeliveryService {

    DeliveryResponse createDelivery(CreateDeliveryRequest request);

    DeliveryResponse updateDelivery(Long id,
                                    UpdateDeliveryRequest request);

    DeliveryResponse assignDrone(Long deliveryId,
                                 AssignDroneRequest request);

    DeliveryResponse updateDeliveryStatus(Long deliveryId,
                                          UpdateDeliveryStatusRequest request);

    DeliveryResponse getDeliveryById(Long id);

    List<DeliveryResponse> getAllDeliveries();

    List<DeliveryResponse> getCustomerDeliveries(Long customerId);

    List<DeliveryResponse> getDroneDeliveries(Long droneId);

    List<DeliveryResponse> getWarehouseDeliveries(Long warehouseId);

    void deleteDelivery(Long id);

}