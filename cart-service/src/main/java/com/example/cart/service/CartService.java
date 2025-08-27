package com.example.cart.service;

import com.example.cart.model.CartItem;

import java.util.List;
import java.util.Optional;

public interface CartService {

    /**
     * Get all cart items for a user
     */
    List<CartItem> getCartItems(String userId);

    /**
     * Add item to cart
     */
    CartItem addToCart(String userId, Long productId, String productName, String productImageUrl, Double price, Integer quantity);

    /**
     * Update cart item quantity
     */
    CartItem updateQuantity(String userId, Long productId, Integer quantity);

    /**
     * Remove item from cart
     */
    void removeFromCart(String userId, Long productId);

    /**
     * Clear entire cart for a user
     */
    void clearCart(String userId);

    /**
     * Get cart item by user ID and product ID
     */
    Optional<CartItem> getCartItem(String userId, Long productId);

    /**
     * Get cart summary (total items and total price)
     */
    CartSummary getCartSummary(String userId);
} 