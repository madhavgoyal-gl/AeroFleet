package com.aerofleet.warehouse.service.impl;

import com.aerofleet.warehouse.client.UserServiceClient;
import com.aerofleet.warehouse.dto.request.CreateWarehouseRequest;
import com.aerofleet.warehouse.dto.response.UserProfileResponse;
import com.aerofleet.warehouse.dto.response.WarehouseResponse;
import com.aerofleet.warehouse.entity.Warehouse;
import com.aerofleet.warehouse.exception.BadRequestException;
import com.aerofleet.warehouse.repository.WarehouseRepository;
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
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WarehouseServiceImplTest {

    @Mock
    private WarehouseRepository warehouseRepository;
    @Mock
    private UserServiceClient userServiceClient;

    @InjectMocks
    private WarehouseServiceImpl warehouseService;

    private CreateWarehouseRequest createRequest;
    private Warehouse warehouse;
    private UserProfileResponse managerResponse;

    @BeforeEach
    void setUp() {
        createRequest = CreateWarehouseRequest.builder()
                .warehouseCode("WH-001")
                .warehouseName("Main Hub")
                .managerId(1L)
                .build();

        warehouse = Warehouse.builder()
                .id(1L)
                .warehouseCode("WH-001")
                .warehouseName("Main Hub")
                .managerId(1L)
                .build();
                
        managerResponse = UserProfileResponse.builder()
                .id(1L)
                .authUserId(1L)
                .firstName("John")
                .lastName("Doe")
                .build();
    }

    @Test
    void testCreateWarehouseSuccess() {
        when(warehouseRepository.existsByWarehouseCode(anyString())).thenReturn(false);
        when(userServiceClient.getUserById(anyLong())).thenReturn(managerResponse);
        when(warehouseRepository.save(any(Warehouse.class))).thenReturn(warehouse);

        WarehouseResponse response = warehouseService.createWarehouse(createRequest);

        assertNotNull(response);
        assertEquals("WH-001", response.getWarehouseCode());
        assertEquals("Main Hub", response.getWarehouseName());
    }

    @Test
    void testCreateWarehouseDuplicateCode() {
        when(warehouseRepository.existsByWarehouseCode(anyString())).thenReturn(true);

        assertThrows(BadRequestException.class, () -> {
            warehouseService.createWarehouse(createRequest);
        });

        verify(warehouseRepository, never()).save(any());
    }

    @Test
    void testGetAllWarehouses() {
        when(warehouseRepository.findAll()).thenReturn(List.of(warehouse));

        List<WarehouseResponse> responses = warehouseService.getAllWarehouses();

        assertNotNull(responses);
        assertEquals(1, responses.size());
        assertEquals("WH-001", responses.get(0).getWarehouseCode());
    }
}
