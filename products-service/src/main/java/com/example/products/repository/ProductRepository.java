package com.example.products.repository;

import com.example.products.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByCategory(String category);
    
    List<Product> findByCategoryOrderBySalesRankDesc(String category);
    
    @Query("SELECT p FROM Product p WHERE p.name LIKE %:query% OR p.description LIKE %:query%")
    List<Product> searchProducts(@Param("query") String query);
    
    @Query("SELECT p FROM Product p ORDER BY p.salesRank DESC")
    List<Product> findPopularProducts();
    
    @Query("SELECT p FROM Product p WHERE p.stockQuantity > 0 ORDER BY p.salesRank DESC")
    List<Product> findAvailablePopularProducts();
    
    List<Product> findByStockQuantityGreaterThan(Integer quantity);
} 