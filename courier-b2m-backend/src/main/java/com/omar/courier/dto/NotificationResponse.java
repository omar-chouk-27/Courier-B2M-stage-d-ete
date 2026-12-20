package com.omar.courier.dto;

import com.omar.courier.model.Notification;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationResponse {
    private Integer id;
    private Integer recipientId;
    private String title;
    private String message;
    private String type;
    private Integer relatedOrderId;
    private Boolean read;
    private LocalDateTime createdAt;

    public static NotificationResponse fromEntity(Notification notification) {
        NotificationResponse response = new NotificationResponse();
        response.setId(notification.getId());
        response.setTitle(notification.getTitle());
        response.setMessage(notification.getMessage());
        response.setType(notification.getType());
        response.setRelatedOrderId(notification.getRelatedOrderId());
        response.setRead(notification.getReadFlag());
        response.setCreatedAt(notification.getCreatedAt());

        if (notification.getRecipient() != null) {
            response.setRecipientId(notification.getRecipient().getId());
        }

        return response;
    }
}
