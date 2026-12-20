package com.omar.courier.controller;

import com.omar.courier.dto.*;
import com.omar.courier.model.Order;
import com.omar.courier.model.OrderStatus;
import com.omar.courier.model.User;
import com.omar.courier.service.OrderService;
import com.omar.courier.service.UserService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<?> getOrders(@RequestParam(required = false) String status) {
        List<Order> orders;

        if (status != null && !status.isEmpty()) {
            try {
                orders = orderService.getOrdersByStatus(OrderStatus.valueOf(status.toUpperCase()));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body("Invalid status");
            }
        } else {
            orders = orderService.getAllOrders();
        }

        List<OrderResponse> responses = orders.stream()
                .map(OrderResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrder(@PathVariable Integer id) {
        return orderService.getOrderById(id)
                .map(order -> ResponseEntity.ok(OrderResponse.fromEntity(order)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<?> getOrderHistory(@PathVariable Integer id) {
        if (orderService.getOrderById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        List<OrderStatusHistoryResponse> history = orderService.getOrderById(id)
                .map(order -> {
                    // This requires adding a method to get history by order
                    // For now returning empty list - should be implemented in OrderService
                    return List.<OrderStatusHistoryResponse>of();
                })
                .orElse(List.of());

        return ResponseEntity.ok(history);
    }

    @PostMapping
    @PreAuthorize("hasRole('WORKER') or hasRole('ADMIN')")
    public ResponseEntity<?> createOrder(@Valid @RequestBody CreateOrderRequest request, Authentication auth) {
        try {
            User creator = userService.getUserByEmail(auth.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Order order = orderService.createOrder(request, creator);
            return ResponseEntity.status(HttpStatus.CREATED).body(OrderResponse.fromEntity(order));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('WORKER') or hasRole('COURIER') or hasRole('ADMIN')")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Integer id,
            @Valid @RequestBody UpdateOrderStatusRequest request,
            Authentication auth) {
        try {
            User changedBy = userService.getUserByEmail(auth.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            OrderStatus newStatus = OrderStatus.valueOf(request.getStatus().toUpperCase());
            Order order = orderService.updateOrderStatus(id, newStatus, changedBy, request.getComment());

            return ResponseEntity.ok(OrderResponse.fromEntity(order));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid status");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN') or hasRole('WORKER')")
    public ResponseEntity<?> assignCourier(
            @PathVariable Integer id,
            @Valid @RequestBody AssignCourierRequest request,
            Authentication auth) {
        try {
            User assignedBy = userService.getUserByEmail(auth.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Order order = orderService.assignCourier(id, request.getCourierId(), assignedBy);
            return ResponseEntity.ok(OrderResponse.fromEntity(order));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/price")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> overridePrice(
            @PathVariable Integer id,
            @Valid @RequestBody PriceOverrideRequest request,
            Authentication auth) {
        try {
            User overriddenBy = userService.getUserByEmail(auth.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Order order = orderService.overridePrice(id, request.getPrice(), overriddenBy);
            return ResponseEntity.ok(OrderResponse.fromEntity(order));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/courier/{courierId}")
    public ResponseEntity<?> getCourierOrders(@PathVariable Integer courierId) {
        List<OrderResponse> orders = orderService.getCourierOrders(courierId).stream()
                .map(OrderResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserOrders(@PathVariable Integer userId) {
        List<OrderResponse> orders = orderService.getUserCreatedOrders(userId).stream()
                .map(OrderResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(orders);
    }
}
