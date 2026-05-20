package tn.dsi.ecommerce.dto;

import java.util.List;

public record OrderRequest(
    String shippingAddress,
    List<OrderItemRequest> items
) {
    public record OrderItemRequest(Long productId, int quantity) {}
}
