package com.example.login.service;

import com.example.login.model.AuthResponse;
import com.example.login.model.LoginRequest;
import com.example.login.model.RegisterRequest;

public interface AuthService {

    /**
     * Register a new user
     */
    AuthResponse register(RegisterRequest request);

    /**
     * Login user
     */
    AuthResponse login(LoginRequest request);

    /**
     * Validate JWT token
     */
    boolean validateToken(String token);

    /**
     * Get username from token
     */
    String getUsernameFromToken(String token);
} 