package com.omar.courier.repository;

import com.omar.courier.model.OrderProof;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderProofRepository extends JpaRepository<OrderProof, Integer> {
    List<OrderProof> findByOrderId(Integer orderId);
}
