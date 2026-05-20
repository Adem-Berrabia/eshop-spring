package tn.dsi.ecommerce.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import tn.dsi.ecommerce.dto.OrderRequest;
import tn.dsi.ecommerce.models.Order;
import tn.dsi.ecommerce.models.User;
import tn.dsi.ecommerce.services.OrderService;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    // Place a new order — linked to the connected user
    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest req,
                                             @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(orderService.placeOrder(req, user));
    }

    // Get only MY orders (current user)
    @GetMapping("/my")
    public ResponseEntity<List<Order>> getMyOrders(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(orderService.getOrdersByUser(user.getId()));
    }

    // Get a specific order by ID (user must own it or be admin)
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id,
                                               @AuthenticationPrincipal User user) {
        Order order = orderService.getOrderById(id);
        // Security check: only owner or admin can see this order
        if (!order.getUser().getId().equals(user.getId())
                && !user.getRole().name().equals("ADMIN")) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(order);
    }
}
