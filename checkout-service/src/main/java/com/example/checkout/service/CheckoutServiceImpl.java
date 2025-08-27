package com.example.checkout.service;

import com.example.checkout.client.CartClient;
import com.example.checkout.client.ProductClient;
import com.example.checkout.model.*;
import com.example.checkout.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CheckoutServiceImpl implements CheckoutService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductClient productClient;

    @Autowired
    private CartClient cartClient;

    @Override
    public Order processCheckout(CheckoutRequest checkoutRequest) {
        // Validate products and check stock
        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        for (CheckoutRequest.CheckoutItem item : checkoutRequest.getItems()) {
            ProductClient.ProductResponse product = productClient.getProduct(item.getProductId());
            
            if (product == null) {
                throw new RuntimeException("Product not found: " + item.getProductId());
            }

            if (product.getStockQuantity() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product: " + product.getName());
            }

            // Update stock
            productClient.updateStockQuantity(item.getProductId(), 
                product.getStockQuantity() - item.getQuantity());

            // Create order item
            OrderItem orderItem = new OrderItem(
                item.getProductId(),
                product.getName(),
                new BigDecimal(product.getPrice()),
                item.getQuantity()
            );
            orderItem.setProductImageUrl(product.getImageUrl());
            orderItems.add(orderItem);

            totalAmount = totalAmount.add(orderItem.getSubtotal());
        }

        // Create order
        Order order = new Order(checkoutRequest.getUserId(), totalAmount);
        order.setShippingAddress(checkoutRequest.getShippingAddress());
        order.setBillingAddress(checkoutRequest.getBillingAddress());
        order.setPaymentMethod(checkoutRequest.getPaymentMethod());
        order.setStatus(OrderStatus.CONFIRMED);

        // Set order items
        for (OrderItem item : orderItems) {
            item.setOrder(order);
        }
        order.setOrderItems(orderItems);

        return orderRepository.save(order);
    }

    @Override
    public Order processCheckoutFromCart(String userId, String shippingAddress, String billingAddress, String paymentMethod) {
        // Get cart items
        List<CartClient.CartItemResponse> cartItems = cartClient.getCart(userId);
        
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // Convert cart items to checkout request
        List<CheckoutRequest.CheckoutItem> checkoutItems = new ArrayList<>();
        for (CartClient.CartItemResponse cartItem : cartItems) {
            checkoutItems.add(new CheckoutRequest.CheckoutItem(cartItem.getProductId(), cartItem.getQuantity()));
        }

        // Create checkout request
        CheckoutRequest checkoutRequest = new CheckoutRequest(userId, checkoutItems, shippingAddress, billingAddress, paymentMethod);

        // Process checkout
        Order order = processCheckout(checkoutRequest);

        // Clear cart after successful checkout
        cartClient.clearCart(userId);

        return order;
    }

    @Override
    public Optional<Order> getOrderById(Long orderId) {
        return orderRepository.findById(orderId);
    }

    @Override
    public List<Order> getOrdersByUserId(String userId) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(userId);
    }

    @Override
    public Order updateOrderStatus(Long orderId, OrderStatus status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            
            // Update timestamps based on status
            if (status == OrderStatus.SHIPPED) {
                order.setShippedDate(java.time.LocalDateTime.now());
            } else if (status == OrderStatus.DELIVERED) {
                order.setDeliveredDate(java.time.LocalDateTime.now());
            }
            
            return orderRepository.save(order);
        }
        throw new RuntimeException("Order not found: " + orderId);
    }

    @Override
    public void cancelOrder(Long orderId) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            
            // Only allow cancellation of pending or confirmed orders
            if (order.getStatus() == OrderStatus.PENDING || order.getStatus() == OrderStatus.CONFIRMED) {
                order.setStatus(OrderStatus.CANCELLED);
                orderRepository.save(order);
                
                // Restore stock
                for (OrderItem item : order.getOrderItems()) {
                    ProductClient.ProductResponse product = productClient.getProduct(item.getProductId());
                    if (product != null) {
                        productClient.updateStockQuantity(item.getProductId(), 
                            product.getStockQuantity() + item.getQuantity());
                    }
                }
            } else {
                throw new RuntimeException("Cannot cancel order with status: " + order.getStatus());
            }
        } else {
            throw new RuntimeException("Order not found: " + orderId);
        }
    }
} 