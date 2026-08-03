package com.aerofleet.warehouse.client;

import com.aerofleet.warehouse.dto.response.UserProfileResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "user-service")
public interface UserServiceClient {

    @GetMapping("/users/{id}")
    UserProfileResponse getUserById(@PathVariable Long id);

}