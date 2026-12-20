package com.omar.courier.repository;

import com.omar.courier.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Integer> {
    List<Notification> findByRecipientIdOrderByCreatedAtDesc(Integer recipientId);

    List<Notification> findByRecipientIdAndReadFlagOrderByCreatedAtDesc(Integer recipientId, Boolean read);

    Long countByRecipientIdAndReadFlag(Integer recipientId, Boolean read);
}
