package com.aerofleet.notification.template;

import com.aerofleet.notification.dto.DeliveryEvent;
import org.springframework.stereotype.Component;

@Component
public class EmailTemplateBuilder {

    public String buildSubject(DeliveryEvent event) {

        return switch (event.getEventType()) {

            case "DELIVERY_CREATED" ->
                    "📦 Your Delivery Has Been Created";

            case "DRONE_ASSIGNED" ->
                    "🚁 Drone Assigned to Your Delivery";

            case "PICKED_UP" ->
                    "📍 Package Picked Up";

            case "IN_TRANSIT" ->
                    "🚚 Your Package is On the Way";

            case "DELIVERED" ->
                    "✅ Package Delivered Successfully";

            case "FAILED" ->
                    "❌ Delivery Failed";

            case "CANCELLED" ->
                    "⚠️ Delivery Cancelled";

            default ->
                    "AeroFleet Delivery Update";
        };
    }

    public String buildBody(DeliveryEvent event) {

        return """
                Hello %s,

                Greetings from AeroFleet!

                We would like to inform you about your delivery.

                Delivery Code : %s
                Current Status : %s

                Event : %s

                Thank you for choosing AeroFleet.

                Regards,
                AeroFleet Team
                """
                .formatted(
                        event.getCustomerName(),
                        event.getDeliveryCode(),
                        event.getStatus(),
                        event.getEventType()
                );
    }
}