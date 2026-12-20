package com.omar.courier.repository;

import com.omar.courier.model.CourierLocation;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CourierLocationRepository extends JpaRepository<CourierLocation, Integer> {
    List<CourierLocation> findByCourierId(Integer courierId);

    List<CourierLocation> findByCourierIdOrderByCreatedAtDesc(Integer courierId, Pageable pageable);

    List<CourierLocation> findByCourierIdAndCreatedAtAfter(Integer courierId, LocalDateTime after);

    @Query("SELECT cl FROM CourierLocation cl WHERE cl.courier.id = :courierId ORDER BY cl.createdAt DESC LIMIT 1")
    CourierLocation findLatestByCourierId(Integer courierId);
}
