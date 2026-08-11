package com.aerofleet.delivery.service.impl;

import com.aerofleet.delivery.client.DroneServiceClient;
import com.aerofleet.delivery.client.UserServiceClient;
import com.aerofleet.delivery.client.WarehouseServiceClient;
import com.aerofleet.delivery.dto.request.CreateDeliveryRequest;
import com.aerofleet.delivery.dto.request.UpdateDeliveryStatusRequest;
import com.aerofleet.delivery.dto.response.*;
import com.aerofleet.delivery.entity.Delivery;
import com.aerofleet.delivery.entity.DeliveryStatus;
import com.aerofleet.delivery.exception.BadRequestException;
import com.aerofleet.delivery.publisher.DeliveryEventPublisher;
import com.aerofleet.delivery.repository.DeliveryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DeliveryServiceImplTest {

    @Mock
    private DeliveryRepository deliveryRepository;
    @Mock
    private UserServiceClient userServiceClient;
    @Mock
    private WarehouseServiceClient warehouseServiceClient;
    @Mock
    private DroneServiceClient droneServiceClient;
    @Mock
    private DeliveryEventPublisher deliveryEventPublisher;

    @InjectMocks
    private DeliveryServiceImpl deliveryService;

    private CreateDeliveryRequest createRequest;
    private Delivery delivery;
    private UserResponse customerResponse;
    private WarehouseResponse warehouseResponse;
    private PackageResponse packageResponse;

    @BeforeEach
    void setUp() {
        createRequest = CreateDeliveryRequest.builder()
                .customerId(1L)
                .warehouseId(1L)
                .packageId(1L)
                .build();

        delivery = Delivery.builder()
                .id(1L)
                .deliveryCode("DEL-ABCDEFGH")
                .customerId(1L)
                .warehouseId(1L)
                .packageId(1L)
                .deliveryStatus(DeliveryStatus.PENDING)
                .build();

        customerResponse = UserResponse.builder()
                .id(1L)
                .firstName("John")
                .lastName("Doe")
                .email("john@example.com")
                .build();

        warehouseResponse = WarehouseResponse.builder()
                .id(1L)
                .build();

        packageResponse = PackageResponse.builder()
                .id(1L)
                .customerId(1L)
                .warehouseId(1L)
                .status("VERIFIED")
                .build();
    }

    @Test
    void testCreateDeliverySuccess() {
        when(userServiceClient.getUserById(anyLong())).thenReturn(ApiResponse.success("OK", customerResponse));
        when(warehouseServiceClient.getWarehouseById(anyLong())).thenReturn(ApiResponse.success("OK", warehouseResponse));
        when(warehouseServiceClient.getPackageById(anyLong())).thenReturn(ApiResponse.success("OK", packageResponse));
        when(deliveryRepository.save(any(Delivery.class))).thenReturn(delivery);
        doNothing().when(deliveryEventPublisher).publish(any());

        DeliveryResponse response = deliveryService.createDelivery(createRequest);

        assertNotNull(response);
        assertEquals(DeliveryStatus.PENDING, response.getDeliveryStatus());
        verify(deliveryRepository, times(1)).save(any(Delivery.class));
    }

    @Test
    void testCreateDeliveryUnverifiedPackage() {
        packageResponse.setStatus("PENDING");
        when(userServiceClient.getUserById(anyLong())).thenReturn(ApiResponse.success("OK", customerResponse));
        when(warehouseServiceClient.getWarehouseById(anyLong())).thenReturn(ApiResponse.success("OK", warehouseResponse));
        when(warehouseServiceClient.getPackageById(anyLong())).thenReturn(ApiResponse.success("OK", packageResponse));

        assertThrows(BadRequestException.class, () -> {
            deliveryService.createDelivery(createRequest);
        });
        
        verify(deliveryRepository, never()).save(any());
    }

    @Test
    void testUpdateDeliveryStatus() {
        UpdateDeliveryStatusRequest statusRequest = new UpdateDeliveryStatusRequest(DeliveryStatus.DRONE_ASSIGNED);
        when(deliveryRepository.findById(anyLong())).thenReturn(Optional.of(delivery));
        when(deliveryRepository.save(any(Delivery.class))).thenReturn(delivery);

        DeliveryResponse response = deliveryService.updateDeliveryStatus(1L, statusRequest);

        assertNotNull(response);
        assertEquals(DeliveryStatus.DRONE_ASSIGNED, response.getDeliveryStatus());
    }

    @Test
    void testGetAllDeliveries() {
        when(deliveryRepository.findAll()).thenReturn(List.of(delivery));

        List<DeliveryResponse> responses = deliveryService.getAllDeliveries();

        assertNotNull(responses);
        assertEquals(1, responses.size());
        assertEquals("DEL-ABCDEFGH", responses.get(0).getDeliveryCode());
    }
}
