package com.aerofleet.delivery.client;

import com.aerofleet.delivery.dto.response.ApiResponse;
import com.aerofleet.delivery.dto.response.DroneResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "drone-service")
public interface DroneServiceClient {

    @GetMapping("/drones/{id}")
    ApiResponse<DroneResponse> getDroneById(@PathVariable Long id);

}