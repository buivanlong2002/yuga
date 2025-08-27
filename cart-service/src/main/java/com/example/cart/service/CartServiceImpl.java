package com.example.cart.service;

import com.example.cart.model.CartItem;
import com.example.cart.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Override
    public List<CartItem> getCartItems(String userId) {
        return cartRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public CartItem addToCart(String userId, Long productId, String productName, String productImageUrl, Double price, Integer quantity) {
        // Check if item already exists in cart
        Optional<CartItem> existingItem = cartRepository.findByUserIdAndProductId(userId, productId);
        
        if (existingItem.isPresent()) {
            // Update quantity if item exists
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            return cartRepository.save(item);
        } else {
            // Create new cart item
            CartItem newItem = new CartItem(userId, productId, productName, BigDecimal.valueOf(price), quantity);
            newItem.setProductImageUrl(productImageUrl);
            return cartRepository.save(newItem);
        }
    }

    @Override
    public CartItem updateQuantity(String userId, Long productId, Integer quantity) {
        Optional<CartItem> existingItem = cartRepository.findByUserIdAndProductId(userId, productId);
        
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            if (quantity <= 0) {
                cartRepository.delete(item);
                return null;
            } else {
                item.setQuantity(quantity);
                return cartRepository.save(item);
            }
        } else {
            throw new RuntimeException("Cart item not found for user: " + userId + " and product: " + productId);
        }
    }

    @Override
    public void removeFromCart(String userId, Long productId) {
        cartRepository.deleteByUserIdAndProductId(userId, productId);
    }

    @Override
    public void clearCart(String userId) {
        cartRepository.deleteByUserId(userId);
    }

    @Override
    public Optional<CartItem> getCartItem(String userId, Long productId) {
        return cartRepository.findByUserIdAndProductId(userId, productId);
    }

    @Override
    public CartSummary getCartSummary(String userId) {
        Long totalItems = cartRepository.countByUserId(userId);
        Double totalPrice = cartRepository.getTotalPriceByUserId(userId);
        
        return new CartSummary(
            totalItems != null ? totalItems : 0L,
            totalPrice != null ? BigDecimal.valueOf(totalPrice) : BigDecimal.ZERO
        );
    }
} 