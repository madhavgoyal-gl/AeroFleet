package com.aerofleet.delivery.client;

import com.aerofleet.delivery.dto.response.ApiResponse;
import com.aerofleet.delivery.dto.response.PackageResponse;
import com.aerofleet.delivery.dto.response.WarehouseResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "warehouse-service")
public interface WarehouseServiceClient {

    @GetMapping("/warehouses/{id}")
    ApiResponse<WarehouseResponse> getWarehouseById(@PathVariable Long id);

    @GetMapping("/packages/{id}")
    ApiResponse<PackageResponse> getPackageById(@PathVariable Long id);

}