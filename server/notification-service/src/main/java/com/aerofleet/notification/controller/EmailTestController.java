package com.aerofleet.notification.controller;

import com.aerofleet.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class EmailTestController {

    private final EmailService emailService;

    @GetMapping("/test-email")
    public String sendEmail() {

        emailService.sendEmail(
                "577nishant@gmail.com",
                "AeroFleet Test Email",
                "Congratulations! Email integration is working successfully."
        );

        return "Email Sent Successfully";

    }
}