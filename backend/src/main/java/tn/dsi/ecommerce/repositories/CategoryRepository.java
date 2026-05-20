package tn.dsi.ecommerce.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.dsi.ecommerce.models.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {}
