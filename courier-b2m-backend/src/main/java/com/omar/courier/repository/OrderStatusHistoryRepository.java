package com.omar.courier.repository;

import com.omar.courier.model.OrderStatusHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderStatusHistoryRepository extends JpaRepository<OrderStatusHistory, Integer> {
    List<OrderStatusHistory> findByOrderIdOrderByChangedAtAsc(Integer orderId);

    List<OrderStatusHistory> findByOrderIdOrderByChangedAtDesc(Integer orderId);

    List<OrderStatusHistory> findByChangedById(Integer userId);
}
