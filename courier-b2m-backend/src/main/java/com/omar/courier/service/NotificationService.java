package com.omar.courier.service;

import com.omar.courier.model.Notification;
import com.omar.courier.model.User;
import com.omar.courier.repository.NotificationRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@Transactional
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;

    public List<Notification> getUserNotifications(Integer userId) {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId);
    }

    public List<Notification> getUnreadNotifications(Integer userId) {
        return notificationRepository.findByRecipientIdAndReadFlagOrderByCreatedAtDesc(userId, false);
    }

    public Long getUnreadCount(Integer userId) {
        return notificationRepository.countByRecipientIdAndReadFlag(userId, false);
    }

    public Notification markAsRead(Integer notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setReadFlag(true);
        return notificationRepository.save(notification);
    }

    public void markAllAsRead(Integer userId) {
        List<Notification> notifications = getUnreadNotifications(userId);
        notifications.forEach(n -> {
            n.setReadFlag(true);
            notificationRepository.save(n);
        });
    }

    public void deleteNotification(Integer notificationId) {
        notificationRepository.deleteById(notificationId);
    }

    public void sendNotification(User recipient, String title, String message, String type, Integer relatedOrderId) {
        Notification notification = new Notification();
        notification.setRecipient(recipient);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setRelatedOrderId(relatedOrderId);
        notification.setReadFlag(false);
        notificationRepository.save(notification);
    }
}
