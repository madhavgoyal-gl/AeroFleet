package com.aerofleet.drone.service.impl;

import com.aerofleet.drone.client.UserServiceClient;
import com.aerofleet.drone.client.WarehouseServiceClient;
import com.aerofleet.drone.dto.request.CreateDroneRequest;
import com.aerofleet.drone.dto.request.UpdateDroneStatusRequest;
import com.aerofleet.drone.dto.response.DroneResponse;
import com.aerofleet.drone.entity.Drone;
import com.aerofleet.drone.entity.DroneStatus;
import com.aerofleet.drone.exception.BadRequestException;
import com.aerofleet.drone.repository.DroneRepository;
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
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DroneServiceImplTest {

    @Mock
    private DroneRepository droneRepository;
    @Mock
    private WarehouseServiceClient warehouseServiceClient;
    @Mock
    private UserServiceClient userServiceClient;

    @InjectMocks
    private DroneServiceImpl droneService;

    private CreateDroneRequest createRequest;
    private Drone drone;

    @BeforeEach
    void setUp() {
        createRequest = CreateDroneRequest.builder()
                .droneCode("DR-001")
                .serialNumber("SN12345")
                .warehouseId(1L)
                .operatorId(1L)
                .build();

        drone = Drone.builder()
                .id(1L)
                .droneCode("DR-001")
                .serialNumber("SN12345")
                .status(DroneStatus.AVAILABLE)
                .batteryPercentage(100.0)
                .build();
    }

    @Test
    void testCreateDroneSuccess() {
        when(droneRepository.existsByDroneCode(anyString())).thenReturn(false);
        when(droneRepository.existsBySerialNumber(anyString())).thenReturn(false);
        when(droneRepository.save(any(Drone.class))).thenReturn(drone);

        DroneResponse response = droneService.createDrone(createRequest);

        assertNotNull(response);
        assertEquals("DR-001", response.getDroneCode());
        assertEquals("SN12345", response.getSerialNumber());
    }

    @Test
    void testCreateDroneDuplicateCode() {
        when(droneRepository.existsByDroneCode(anyString())).thenReturn(true);

        assertThrows(BadRequestException.class, () -> {
            droneService.createDrone(createRequest);
        });

        verify(droneRepository, never()).save(any());
    }

    @Test
    void testUpdateDroneStatus() {
        UpdateDroneStatusRequest statusRequest = new UpdateDroneStatusRequest(DroneStatus.BUSY);
        when(droneRepository.findById(anyLong())).thenReturn(Optional.of(drone));
        when(droneRepository.save(any(Drone.class))).thenReturn(drone);

        DroneResponse response = droneService.updateDroneStatus(1L, statusRequest);

        assertNotNull(response);
        assertEquals(DroneStatus.BUSY, response.getStatus()); // since we updated the mocked object directly
    }

    @Test
    void testGetAvailableDrones() {
        when(droneRepository.findByStatus(DroneStatus.AVAILABLE)).thenReturn(List.of(drone));

        List<DroneResponse> responses = droneService.getAvailableDrones();

        assertNotNull(responses);
        assertEquals(1, responses.size());
        assertEquals(DroneStatus.AVAILABLE, responses.get(0).getStatus());
    }
}
