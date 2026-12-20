package com.omar.courier.service;

import com.omar.courier.dto.CreateOrderRequest;
import com.omar.courier.dto.OrderResponse;
import com.omar.courier.model.*;
import com.omar.courier.repository.*;
import com.omar.courier.util.PricingUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@Transactional
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OrderStatusHistoryRepository historyRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    public Order createOrder(CreateOrderRequest request, User creator) {
        double distance = PricingUtil.haversineDistanceKm(
                request.getPickupLat(), request.getPickupLng(),
                request.getDropoffLat(), request.getDropoffLng()
        );
        double price = PricingUtil.calculatePrice(distance);

        Order order = new Order();
        order.setPickupAddress(request.getPickupAddress());
        order.setDropoffAddress(request.getDropoffAddress());
        order.setPickupLat(request.getPickupLat());
        order.setPickupLng(request.getPickupLng());
        order.setDropoffLat(request.getDropoffLat());
        order.setDropoffLng(request.getDropoffLng());
        order.setNotes(request.getNotes());
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedBy(creator);
        order.setDistanceKm(distance);
        order.setPrice(price);

        Order saved = orderRepository.save(order);
        recordHistory(saved, OrderStatus.PENDING, creator, "Order created");

        return saved;
    }

    public Optional<Order> getOrderById(Integer id) {
        return orderRepository.findById(id);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status);
    }

    public List<Order> getCourierOrders(Integer courierId) {
        return orderRepository.findByCourierId(courierId);
    }

    public List<Order> getCourierOrdersByStatus(Integer courierId, OrderStatus status) {
        return orderRepository.findByCourierIdAndStatus(courierId, status);
    }

    public List<Order> getUserCreatedOrders(Integer userId) {
        return orderRepository.findByCreatedById(userId);
    }

    public Order assignCourier(Integer orderId, Integer courierId, User assignedBy) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        User courier = userRepository.findById(courierId)
                .orElseThrow(() -> new RuntimeException("Courier not found"));

        if (courier.getRole() != Role.COURIER) {
            throw new RuntimeException("User is not a courier");
        }

        order.setCourier(courier);
        order.setStatus(OrderStatus.ASSIGNED);

        Order saved = orderRepository.save(order);
        recordHistory(saved, OrderStatus.ASSIGNED, assignedBy, "Courier assigned: " + courier.getFullName());

        // Notify courier
        sendNotification(courier, "Order Assigned", 
                "You have been assigned order #" + order.getId(), "ORDER_ASSIGNED", order.getId());

        return saved;
    }

    public Order updateOrderStatus(Integer orderId, OrderStatus newStatus, User changedBy, String comment) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        OrderStatus oldStatus = order.getStatus();
        order.setStatus(newStatus);

        if (newStatus == OrderStatus.DELIVERED && order.getActualDeliveryTime() == null) {
            order.setActualDeliveryTime(LocalDateTime.now());
        }

        Order saved = orderRepository.save(order);
        recordHistory(saved, newStatus, changedBy, comment);

        // Notify relevant parties
        if (order.getCourier() != null) {
            sendNotification(order.getCourier(), "Order Status Changed",
                    "Order #" + order.getId() + " status changed to " + newStatus, "STATUS_CHANGED", order.getId());
        }

        sendNotification(order.getCreatedBy(), "Order Status Changed",
                "Order #" + order.getId() + " status changed to " + newStatus, "STATUS_CHANGED", order.getId());

        return saved;
    }

    public Order overridePrice(Integer orderId, Double newPrice, User overriddenBy) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setPriceOverride(newPrice);
        return orderRepository.save(order);
    }

    public void recordHistory(Order order, OrderStatus status, User changedBy, String comment) {
        OrderStatusHistory history = new OrderStatusHistory();
        history.setOrder(order);
        history.setStatus(status);
        history.setChangedBy(changedBy);
        history.setComment(comment);
        historyRepository.save(history);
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
