package com.omar.courier.dto;

import com.omar.courier.model.Role;
import com.omar.courier.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private Integer id;
    private String email;
    private String fullName;
    private String phone;
    private Role role;
    private Boolean active;
    private String profilePictureUrl;
    private Double currentLatitude;
    private Double currentLongitude;
    private LocalDateTime lastLocationUpdate;
    private LocalDateTime createdAt;

    public static UserResponse fromEntity(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setFullName(user.getFullName());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole());
        response.setActive(user.getActive());
        response.setProfilePictureUrl(user.getProfilePictureUrl());
        response.setCurrentLatitude(user.getCurrentLatitude());
        response.setCurrentLongitude(user.getCurrentLongitude());
        response.setLastLocationUpdate(user.getLastLocationUpdate());
        response.setCreatedAt(user.getCreatedAt());
        return response;
    }
}
