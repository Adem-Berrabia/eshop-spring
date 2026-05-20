package tn.dsi.ecommerce.dto;

public record AuthResponse(String token, String role, Long userId, String username) {}
