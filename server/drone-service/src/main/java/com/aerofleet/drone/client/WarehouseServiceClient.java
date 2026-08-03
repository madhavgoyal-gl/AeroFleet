package com.aerofleet.drone.client;

import com.aerofleet.drone.dto.response.ApiResponse;
import com.aerofleet.drone.dto.response.WarehouseResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "warehouse-service")
public interface WarehouseServiceClient {

    @GetMapping("/warehouses/{id}")
    ApiResponse<WarehouseResponse> getWarehouseById(@PathVariable Long id);

}