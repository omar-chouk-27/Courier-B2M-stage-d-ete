package com.omar.courier.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateLocationRequest {
    @NotNull(message = "Latitude is required")
    @DecimalMin("-90")
    @DecimalMax("90")
    private Double latitude;

    @NotNull(message = "Longitude is required")
    @DecimalMin("-180")
    @DecimalMax("180")
    private Double longitude;

    private Double accuracy;

    private String address;
}
