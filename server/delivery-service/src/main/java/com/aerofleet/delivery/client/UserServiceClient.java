package com.aerofleet.delivery.client;

import com.aerofleet.delivery.dto.response.ApiResponse;
import com.aerofleet.delivery.dto.response.UserResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "user-service")
public interface UserServiceClient {

    @GetMapping("/users/{authUserId}")
    ApiResponse<UserResponse> getUserById(@PathVariable Long authUserId);

}