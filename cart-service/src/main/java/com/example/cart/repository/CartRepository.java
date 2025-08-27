package com.example.cart.repository;

import com.example.cart.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<CartItem, Long> {

    /**
     * Find all cart items for a specific user
     */
    List<CartItem> findByUserIdOrderByCreatedAtDesc(String userId);

    /**
     * Find a specific cart item by user ID and product ID
     */
    Optional<CartItem> findByUserIdAndProductId(String userId, Long productId);

    /**
     * Delete all cart items for a specific user
     */
    @Modifying
    @Query("DELETE FROM CartItem c WHERE c.userId = :userId")
    void deleteByUserId(@Param("userId") String userId);

    /**
     * Delete a specific cart item by user ID and product ID
     */
    @Modifying
    @Query("DELETE FROM CartItem c WHERE c.userId = :userId AND c.productId = :productId")
    void deleteByUserIdAndProductId(@Param("userId") String userId, @Param("productId") Long productId);

    /**
     * Count total items in cart for a user
     */
    @Query("SELECT COUNT(c) FROM CartItem c WHERE c.userId = :userId")
    Long countByUserId(@Param("userId") String userId);

    /**
     * Calculate total price for a user's cart
     */
    @Query("SELECT SUM(c.price * c.quantity) FROM CartItem c WHERE c.userId = :userId")
    Double getTotalPriceByUserId(@Param("userId") String userId);
} 