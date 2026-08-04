package com.aerofleet.notification.service.impl;

import com.aerofleet.notification.dto.DeliveryEvent;
import com.aerofleet.notification.service.EmailService;
import com.aerofleet.notification.service.NotificationService;
import com.aerofleet.notification.template.EmailTemplateBuilder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final EmailService emailService;
    private final EmailTemplateBuilder emailTemplateBuilder;

    @Override
    public void processDeliveryEvent(DeliveryEvent event) {

        String subject =
                emailTemplateBuilder.buildSubject(event);

        String body =
                emailTemplateBuilder.buildBody(event);

        emailService.sendEmail(
                event.getCustomerEmail(),
                subject,
                body
        );
    }
}