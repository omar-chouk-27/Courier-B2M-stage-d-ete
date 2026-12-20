package com.omar.courier.repository;

import com.omar.courier.model.Order;
import com.omar.courier.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {
    List<Order> findByStatus(OrderStatus status);

    List<Order> findByCourierId(Integer courierId);

    List<Order> findByCreatedById(Integer userId);

    List<Order> findByCourierIdAndStatus(Integer courierId, OrderStatus status);
}
