package com.omar.courier.controller;

import com.omar.courier.dto.CourierLocationResponse;
import com.omar.courier.dto.UpdateLocationRequest;
import com.omar.courier.model.CourierLocation;
import com.omar.courier.model.User;
import com.omar.courier.service.CourierLocationService;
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
@RequestMapping("/locations")
public class CourierLocationController {
    @Autowired
    private CourierLocationService locationService;

    @Autowired
    private UserService userService;

    @PostMapping("/update")
    @PreAuthorize("hasRole('COURIER')")
    public ResponseEntity<?> updateLocation(
            @Valid @RequestBody UpdateLocationRequest request,
            Authentication auth) {
        try {
            User courier = userService.getUserByEmail(auth.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            CourierLocation location = locationService.recordLocation(
                    courier,
                    request.getLatitude(),
                    request.getLongitude(),
                    request.getAccuracy(),
                    request.getAddress()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(CourierLocationResponse.fromEntity(location));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/courier/{courierId}")
    public ResponseEntity<?> getCourierLocationHistory(@PathVariable Integer courierId) {
        List<CourierLocationResponse> history = locationService.getCourierLocationHistory(courierId).stream()
                .map(CourierLocationResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(history);
    }

    @GetMapping("/courier/{courierId}/latest")
    public ResponseEntity<?> getLatestLocation(@PathVariable Integer courierId) {
        return locationService.getLatestCourierLocation(courierId)
                .map(location -> ResponseEntity.ok(CourierLocationResponse.fromEntity(location)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/courier/{courierId}/recent")
    public ResponseEntity<?> getRecentLocations(
            @PathVariable Integer courierId,
            @RequestParam(defaultValue = "10") int limit) {
        List<CourierLocationResponse> history = locationService.getCourierLocationHistory(courierId, limit).stream()
                .map(CourierLocationResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(history);
    }
}
