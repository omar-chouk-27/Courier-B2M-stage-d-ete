package com.omar.courier.dto;

import com.omar.courier.model.Order;
import com.omar.courier.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {
    private Integer id;
    private String pickupAddress;
    private String dropoffAddress;
    private Double pickupLat;
    private Double pickupLng;
    private Double dropoffLat;
    private Double dropoffLng;
    private String notes;
    private OrderStatus status;
    private Double distanceKm;
    private Double price;
    private Double priceOverride;
    private Double finalPrice;
    private Integer courierId;
    private String courierName;
    private Integer createdById;
    private String createdByName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime estimatedDeliveryTime;
    private LocalDateTime actualDeliveryTime;

    public static OrderResponse fromEntity(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setPickupAddress(order.getPickupAddress());
        response.setDropoffAddress(order.getDropoffAddress());
        response.setPickupLat(order.getPickupLat());
        response.setPickupLng(order.getPickupLng());
        response.setDropoffLat(order.getDropoffLat());
        response.setDropoffLng(order.getDropoffLng());
        response.setNotes(order.getNotes());
        response.setStatus(order.getStatus());
        response.setDistanceKm(order.getDistanceKm());
        response.setPrice(order.getPrice());
        response.setPriceOverride(order.getPriceOverride());
        response.setFinalPrice(order.getFinalPrice());
        response.setCreatedAt(order.getCreatedAt());
        response.setUpdatedAt(order.getUpdatedAt());
        response.setEstimatedDeliveryTime(order.getEstimatedDeliveryTime());
        response.setActualDeliveryTime(order.getActualDeliveryTime());

        if (order.getCourier() != null) {
            response.setCourierId(order.getCourier().getId());
            response.setCourierName(order.getCourier().getFullName());
        }

        if (order.getCreatedBy() != null) {
            response.setCreatedById(order.getCreatedBy().getId());
            response.setCreatedByName(order.getCreatedBy().getFullName());
        }

        return response;
    }
}
