package tn.dsi.ecommerce.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import tn.dsi.ecommerce.dto.RegisterRequest;
import tn.dsi.ecommerce.models.*;
import tn.dsi.ecommerce.repositories.CategoryRepository;
import tn.dsi.ecommerce.services.OrderService;
import tn.dsi.ecommerce.services.ProductService;
import tn.dsi.ecommerce.services.UserService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AdminController {

    private final UserService userService;
    private final ProductService productService;
    private final OrderService orderService;
    private final CategoryRepository categoryRepository;

    // ─────────────────────────────────────────────
    // 👤 USER MANAGEMENT
    // ─────────────────────────────────────────────

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PostMapping("/users/admin")
    public ResponseEntity<?> createAdmin(@RequestBody RegisterRequest req) {
        try {
            User admin = userService.registerAdmin(req);
            return ResponseEntity.ok(admin);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    // ─────────────────────────────────────────────
    // 📦 PRODUCT MANAGEMENT
    // ─────────────────────────────────────────────

    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @PostMapping("/products")
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        return ResponseEntity.ok(productService.createProduct(product));
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id,
                                                  @RequestBody Product product) {
        return ResponseEntity.ok(productService.updateProduct(id, product));
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }

    // ─────────────────────────────────────────────
    // 🗂️ CATEGORY MANAGEMENT
    // ─────────────────────────────────────────────

    @GetMapping("/categories")
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    @PostMapping("/categories")
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        return ResponseEntity.ok(categoryRepository.save(category));
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable Long id,
                                                    @RequestBody Category details) {
        return categoryRepository.findById(id).map(cat -> {
            cat.setName(details.getName());
            cat.setDescription(details.getDescription());
            return ResponseEntity.ok(categoryRepository.save(cat));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        categoryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ─────────────────────────────────────────────
    // 🧾 ORDER MANAGEMENT
    // ─────────────────────────────────────────────

    @GetMapping("/orders")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id,
                                                    @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    // ─────────────────────────────────────────────
    // 📊 DASHBOARD STATS
    // ─────────────────────────────────────────────

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        long totalUsers    = userService.getAllUsers().size();
        long totalProducts = productService.getAllProducts().size();
        long totalOrders   = orderService.getAllOrders().size();
        double totalRevenue = orderService.getAllOrders().stream()
            .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0.0)
            .sum();

        return ResponseEntity.ok(Map.of(
            "totalUsers",    totalUsers,
            "totalProducts", totalProducts,
            "totalOrders",   totalOrders,
            "totalRevenue",  totalRevenue
        ));
    }
}
