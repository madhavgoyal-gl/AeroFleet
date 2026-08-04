package com.aerofleet.notification.service;

import com.aerofleet.notification.dto.DeliveryEvent;

public interface NotificationService {

    void processDeliveryEvent(DeliveryEvent event);

}