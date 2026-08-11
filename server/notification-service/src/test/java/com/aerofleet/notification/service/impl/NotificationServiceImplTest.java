package com.aerofleet.notification.service.impl;

import com.aerofleet.notification.dto.DeliveryEvent;
import com.aerofleet.notification.service.EmailService;
import com.aerofleet.notification.template.EmailTemplateBuilder;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceImplTest {

    @Mock
    private EmailService emailService;
    
    @Mock
    private EmailTemplateBuilder emailTemplateBuilder;

    @InjectMocks
    private NotificationServiceImpl notificationService;

    private DeliveryEvent deliveryEvent;

    @BeforeEach
    void setUp() {
        deliveryEvent = DeliveryEvent.builder()
                .deliveryId(1L)
                .deliveryCode("DEL-1234")
                .customerId(1L)
                .customerName("John Doe")
                .customerEmail("john@example.com")
                .eventType("DELIVERY_CREATED")
                .status("PENDING")
                .eventTime(LocalDateTime.now())
                .build();
    }

    @Test
    void testProcessDeliveryEvent() {
        String expectedSubject = "Delivery Created";
        String expectedBody = "Your delivery DEL-1234 has been created.";

        when(emailTemplateBuilder.buildSubject(any(DeliveryEvent.class))).thenReturn(expectedSubject);
        when(emailTemplateBuilder.buildBody(any(DeliveryEvent.class))).thenReturn(expectedBody);
        doNothing().when(emailService).sendEmail(anyString(), anyString(), anyString());

        notificationService.processDeliveryEvent(deliveryEvent);

        verify(emailTemplateBuilder, times(1)).buildSubject(deliveryEvent);
        verify(emailTemplateBuilder, times(1)).buildBody(deliveryEvent);
        verify(emailService, times(1)).sendEmail(eq("john@example.com"), eq(expectedSubject), eq(expectedBody));
    }
}
