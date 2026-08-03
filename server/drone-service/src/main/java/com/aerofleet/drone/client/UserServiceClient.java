package com.aerofleet.drone.client;

import com.aerofleet.drone.dto.response.ApiResponse;
import com.aerofleet.drone.dto.response.UserResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "user-service")
public interface UserServiceClient {

    @GetMapping("/users/{id}")
    ApiResponse<UserResponse> getUserById(@PathVariable Long id);

}