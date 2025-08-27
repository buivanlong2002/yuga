package com.example.checkout.repository;

import com.example.checkout.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserId(String userId);
    
    List<Order> findByUserIdOrderByOrderDateDesc(String userId);
    
    List<Order> findByStatus(com.example.checkout.model.OrderStatus status);
} 