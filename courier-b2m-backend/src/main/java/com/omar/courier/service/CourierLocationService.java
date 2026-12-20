package com.omar.courier.service;

import com.omar.courier.model.CourierLocation;
import com.omar.courier.model.User;
import com.omar.courier.repository.CourierLocationRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@Transactional
public class CourierLocationService {
    @Autowired
    private CourierLocationRepository locationRepository;

    @Autowired
    private UserService userService;

    public CourierLocation recordLocation(User courier, Double latitude, Double longitude, Double accuracy, String address) {
        CourierLocation location = new CourierLocation();
        location.setCourier(courier);
        location.setLatitude(latitude);
        location.setLongitude(longitude);
        location.setAccuracy(accuracy);
        location.setAddress(address);

        // Update user's current location
        userService.updateLocation(courier.getId(), latitude, longitude, accuracy, address);

        return locationRepository.save(location);
    }

    public List<CourierLocation> getCourierLocationHistory(Integer courierId) {
        return locationRepository.findByCourierId(courierId);
    }

    public List<CourierLocation> getCourierLocationHistory(Integer courierId, int limit) {
        return locationRepository.findByCourierIdOrderByCreatedAtDesc(courierId, PageRequest.of(0, limit));
    }

    public List<CourierLocation> getCourierLocationSince(Integer courierId, LocalDateTime since) {
        return locationRepository.findByCourierIdAndCreatedAtAfter(courierId, since);
    }

    public Optional<CourierLocation> getLatestCourierLocation(Integer courierId) {
        try {
            return Optional.ofNullable(locationRepository.findLatestByCourierId(courierId));
        } catch (Exception e) {
            log.warn("Could not fetch latest location for courier {}: {}", courierId, e.getMessage());
            return Optional.empty();
        }
    }
}
