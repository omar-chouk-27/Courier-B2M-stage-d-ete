package com.omar.courier.dto;

import com.omar.courier.model.CourierLocation;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourierLocationResponse {
    private Integer id;
    private Integer courierId;
    private String courierName;
    private Double latitude;
    private Double longitude;
    private Double accuracy;
    private String address;
    private LocalDateTime createdAt;

    public static CourierLocationResponse fromEntity(CourierLocation location) {
        CourierLocationResponse response = new CourierLocationResponse();
        response.setId(location.getId());
        response.setLatitude(location.getLatitude());
        response.setLongitude(location.getLongitude());
        response.setAccuracy(location.getAccuracy());
        response.setAddress(location.getAddress());
        response.setCreatedAt(location.getCreatedAt());

        if (location.getCourier() != null) {
            response.setCourierId(location.getCourier().getId());
            response.setCourierName(location.getCourier().getFullName());
        }

        return response;
    }
}
