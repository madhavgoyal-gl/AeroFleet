package com.aerofleet.notification.consumer;

import com.aerofleet.notification.dto.DeliveryEvent;
import com.aerofleet.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DeliveryEventConsumer {

    private final NotificationService notificationService;

    @KafkaListener(
            topics = "delivery-events",
            groupId = "notification-group"
    )
    public void consume(DeliveryEvent event) {

        log.info("Received Event : {}", event);

        notificationService.processDeliveryEvent(event);

    }
}