package com.aerofleet.authentication.client;

import com.aerofleet.authentication.dto.request.CreateUserProfileRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "user-service")
public interface UserServiceClient {

    @PostMapping("/users")
    void createProfile(@RequestBody CreateUserProfileRequest request);

}