package com.aerofleet.notification.service.impl;

import com.aerofleet.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Override
    public void sendEmail(
            String to,
            String subject,
            String body) {

        try {

            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);

            mailSender.send(message);

            log.info("========================================");
            log.info("Email Sent Successfully");
            log.info("To      : {}", to);
            log.info("Subject : {}", subject);
            log.info("========================================");

        } catch (Exception ex) {

            log.error("Failed to send email : {}", ex.getMessage());

        }
    }
}