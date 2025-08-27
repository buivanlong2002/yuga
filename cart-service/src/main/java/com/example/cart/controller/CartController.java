package com.example.cart.controller;

import com.example.cart.model.CartItem;
import com.example.cart.service.CartService;
import com.example.cart.service.CartSummary;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    /**
     * Get all cart items for a user
     */
    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItem>> getCartItems(@PathVariable String userId) {
        List<CartItem> cartItems = cartService.getCartItems(userId);
        return ResponseEntity.ok(cartItems);
    }

    /**
     * Add item to cart
     */
    @PostMapping("/{userId}/add")
    public ResponseEntity<CartItem> addToCart(
            @PathVariable String userId,
            @RequestParam Long productId,
            @RequestParam String productName,
            @RequestParam(required = false) String productImageUrl,
            @RequestParam Double price,
            @RequestParam Integer quantity) {
        
        CartItem cartItem = cartService.addToCart(userId, productId, productName, productImageUrl, price, quantity);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
    }

    /**
     * Update cart item quantity
     */
    @PutMapping("/{userId}/update")
    public ResponseEntity<CartItem> updateQuantity(
            @PathVariable String userId,
            @RequestParam Long productId,
            @RequestParam Integer quantity) {
        
        CartItem cartItem = cartService.updateQuantity(userId, productId, quantity);
        if (cartItem == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(cartItem);
    }

    /**
     * Remove item from cart
     */
    @DeleteMapping("/{userId}/remove")
    public ResponseEntity<Void> removeFromCart(
            @PathVariable String userId,
            @RequestParam Long productId) {
        
        cartService.removeFromCart(userId, productId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Clear entire cart
     */
    @DeleteMapping("/{userId}/clear")
    public ResponseEntity<Void> clearCart(@PathVariable String userId) {
        cartService.clearCart(userId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Get cart summary
     */
    @GetMapping("/{userId}/summary")
    public ResponseEntity<CartSummary> getCartSummary(@PathVariable String userId) {
        CartSummary summary = cartService.getCartSummary(userId);
        return ResponseEntity.ok(summary);
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Cart Service is running!");
    }
} 