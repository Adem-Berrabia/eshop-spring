package tn.dsi.ecommerce;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import tn.dsi.ecommerce.models.*;
import tn.dsi.ecommerce.repositories.*;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initDatabase(
            UserRepository userRepo,
            CategoryRepository categoryRepo,
            ProductRepository productRepo,
            JdbcTemplate jdbcTemplate) {

        return args -> {
            try {
                jdbcTemplate.execute("ALTER TABLE users DROP COLUMN username");
            } catch (Exception ignored) {
                // Legacy column already removed
            }

            // ── Admin user
            if (!userRepo.existsByEmail("admin@eshop.tn")) {
                userRepo.save(User.builder()
                    .displayName("Admin")
                    .email("admin@eshop.tn")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build());
                System.out.println("✅ Admin créé  →  admin@eshop.tn / admin123");
            }

            // ── Test user
            if (!userRepo.existsByEmail("user@eshop.tn")) {
                userRepo.save(User.builder()
                    .displayName("TestUser")
                    .email("user@eshop.tn")
                    .password(passwordEncoder.encode("user123"))
                    .role(Role.USER)
                    .build());
                System.out.println("✅ User créé   →  user@eshop.tn / user123");
            }

            // ── Categories
            if (categoryRepo.count() == 0) {
                Category informatique = categoryRepo.save(
                    Category.builder().name("Informatique").description("PC, laptops, accessoires").build());
                Category peripheriques = categoryRepo.save(
                    Category.builder().name("Périphériques").description("Souris, claviers, écrans").build());
                Category smartphones = categoryRepo.save(
                    Category.builder().name("Smartphones").description("Téléphones et tablettes").build());

                // ── Products
                productRepo.save(Product.builder()
                    .name("PC Gamer Pro")
                    .description("RTX 4060, 16GB RAM, SSD 512GB")
                    .price(2800.0).quantity(5)
                    .imageUrl("https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400")
                    .category(informatique).build());

                productRepo.save(Product.builder()
                    .name("Laptop Dell XPS")
                    .description("Core i7, 32GB RAM, écran OLED")
                    .price(3500.0).quantity(8)
                    .imageUrl("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400")
                    .category(informatique).build());

                productRepo.save(Product.builder()
                    .name("Souris Logitech MX Master")
                    .description("Sans fil, ergonomique, RGB")
                    .price(150.0).quantity(30)
                    .imageUrl("https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400")
                    .category(peripheriques).build());

                productRepo.save(Product.builder()
                    .name("Clavier Mécanique K95")
                    .description("Switches Cherry MX Red, rétroéclairé")
                    .price(320.0).quantity(15)
                    .imageUrl("https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400")
                    .category(peripheriques).build());

                productRepo.save(Product.builder()
                    .name("Samsung Galaxy S24")
                    .description("6.2\", 256GB, 50MP, 5G")
                    .price(1200.0).quantity(20)
                    .imageUrl("https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400")
                    .category(smartphones).build());

                System.out.println("✅ Catégories et produits initialisés !");
            }
        };
    }
}
