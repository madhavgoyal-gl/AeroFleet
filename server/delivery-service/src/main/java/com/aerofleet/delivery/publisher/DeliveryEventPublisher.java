package com.aerofleet.delivery.publisher;

import com.aerofleet.delivery.config.KafkaTopics;
import com.aerofleet.delivery.dto.DeliveryEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class DeliveryEventPublisher {

    private final KafkaTemplate<String, DeliveryEvent> kafkaTemplate;

    public void publish(DeliveryEvent event) {

        kafkaTemplate.send(
                KafkaTopics.DELIVERY_EVENTS,
                event
        );

        log.info(
                "Delivery Event Published : {}",
                event.getEventType()
        );

    }

}