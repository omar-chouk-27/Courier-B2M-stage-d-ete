package com.omar.courier.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateOrderRequest {
    @NotBlank(message = "Pickup address is required")
    private String pickupAddress;

    @NotBlank(message = "Dropoff address is required")
    private String dropoffAddress;

    @NotNull(message = "Pickup latitude is required")
    @DecimalMin("-90")
    @DecimalMax("90")
    private Double pickupLat;

    @NotNull(message = "Pickup longitude is required")
    @DecimalMin("-180")
    @DecimalMax("180")
    private Double pickupLng;

    @NotNull(message = "Dropoff latitude is required")
    @DecimalMin("-90")
    @DecimalMax("90")
    private Double dropoffLat;

    @NotNull(message = "Dropoff longitude is required")
    @DecimalMin("-180")
    @DecimalMax("180")
    private Double dropoffLng;

    private String notes;
}
