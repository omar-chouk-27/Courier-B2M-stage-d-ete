package com.omar.courier.dto;

import com.omar.courier.model.OrderProof;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderProofResponse {
    private Integer id;
    private Integer orderId;
    private String proofUrl;
    private String proofType;
    private String comment;
    private LocalDateTime createdAt;

    public static OrderProofResponse fromEntity(OrderProof proof) {
        OrderProofResponse response = new OrderProofResponse();
        response.setId(proof.getId());
        response.setProofUrl(proof.getProofUrl());
        response.setProofType(proof.getProofType());
        response.setComment(proof.getComment());
        response.setCreatedAt(proof.getCreatedAt());

        if (proof.getOrder() != null) {
            response.setOrderId(proof.getOrder().getId());
        }

        return response;
    }
}
