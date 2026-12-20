package com.omar.courier.dto;

import com.omar.courier.model.OrderStatusHistory;
import com.omar.courier.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderStatusHistoryResponse {
    private Integer id;
    private Integer orderId;
    private OrderStatus status;
    private Integer changedById;
    private String changedByName;
    private String comment;
    private LocalDateTime changedAt;

    public static OrderStatusHistoryResponse fromEntity(OrderStatusHistory history) {
        OrderStatusHistoryResponse response = new OrderStatusHistoryResponse();
        response.setId(history.getId());
        response.setStatus(history.getStatus());
        response.setComment(history.getComment());
        response.setChangedAt(history.getChangedAt());

        if (history.getOrder() != null) {
            response.setOrderId(history.getOrder().getId());
        }

        if (history.getChangedBy() != null) {
            response.setChangedById(history.getChangedBy().getId());
            response.setChangedByName(history.getChangedBy().getFullName());
        }

        return response;
    }
}
