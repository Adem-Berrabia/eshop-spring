package tn.dsi.ecommerce.services;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.dsi.ecommerce.dto.OrderRequest;
import tn.dsi.ecommerce.models.*;
import tn.dsi.ecommerce.repositories.OrderRepository;
import tn.dsi.ecommerce.repositories.ProductRepository;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    @Transactional
    public Order placeOrder(OrderRequest req, User user) {
        List<OrderItem> items = new ArrayList<>();
        double total = 0.0;

        Order order = Order.builder()
            .user(user)
            .orderDate(LocalDateTime.now())
            .status("En attente")
            .shippingAddress(req.shippingAddress())
            .build();

        for (OrderRequest.OrderItemRequest itemReq : req.items()) {
            Product product = productRepository.findById(itemReq.productId())
                .orElseThrow(() -> new RuntimeException("Product not found: " + itemReq.productId()));

            if (product.getQuantity() < itemReq.quantity()) {
                throw new RuntimeException("Stock insuffisant pour: " + product.getName());
            }

            product.setQuantity(product.getQuantity() - itemReq.quantity());
            productRepository.save(product);

            OrderItem item = OrderItem.builder()
                .order(order)
                .product(product)
                .quantity(itemReq.quantity())
                .unitPrice(product.getPrice())
                .build();

            items.add(item);
            total += item.getSubtotal();
        }

        order.setItems(items);
        order.setTotalAmount(total);

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    public Order updateStatus(Long id, String status) {
        Order order = getOrderById(id);
        order.setStatus(status);
        return orderRepository.save(order);
    }
}
