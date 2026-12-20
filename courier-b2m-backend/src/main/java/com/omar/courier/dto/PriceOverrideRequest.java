package com.omar.courier.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PriceOverrideRequest {
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    private Double price;

    private String reason;
}
