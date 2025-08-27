package com.example.products.service;

import com.example.products.model.Product;
import java.util.List;
import java.util.Optional;

public interface ProductService {
    
    List<Product> getAllProducts();
    
    Optional<Product> getProductById(Long id);
    
    List<Product> getProductsByCategory(String category);
    
    List<Product> searchProducts(String query);
    
    List<Product> getPopularProducts();
    
    Product createProduct(Product product);
    
    Product updateProduct(Long id, Product product);
    
    void deleteProduct(Long id);
    
    boolean updateStockQuantity(Long productId, Integer quantity);
} 