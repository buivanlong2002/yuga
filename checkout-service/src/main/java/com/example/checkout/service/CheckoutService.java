package com.example.checkout.service;

import com.example.checkout.model.CheckoutRequest;
import com.example.checkout.model.Order;
import java.util.List;
import java.util.Optional;

public interface CheckoutService {
    
    Order processCheckout(CheckoutRequest checkoutRequest);
    
    Order processCheckoutFromCart(String userId, String shippingAddress, String billingAddress, String paymentMethod);
    
    Optional<Order> getOrderById(Long orderId);
    
    List<Order> getOrdersByUserId(String userId);
    
    Order updateOrderStatus(Long orderId, com.example.checkout.model.OrderStatus status);
    
    void cancelOrder(Long orderId);
} 