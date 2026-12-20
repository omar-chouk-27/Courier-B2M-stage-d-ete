package com.omar.courier.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssignCourierRequest {
    @NotNull(message = "Courier ID is required")
    private Integer courierId;
}
