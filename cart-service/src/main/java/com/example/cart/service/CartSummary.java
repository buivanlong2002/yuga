package com.example.cart.service;

import java.math.BigDecimal;

public class CartSummary {
    private Long totalItems;
    private BigDecimal totalPrice;

    public CartSummary() {
    }

    public CartSummary(Long totalItems, BigDecimal totalPrice) {
        this.totalItems = totalItems;
        this.totalPrice = totalPrice;
    }

    public Long getTotalItems() {
        return totalItems;
    }

    public void setTotalItems(Long totalItems) {
        this.totalItems = totalItems;
    }

    public BigDecimal getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(BigDecimal totalPrice) {
        this.totalPrice = totalPrice;
    }
} 