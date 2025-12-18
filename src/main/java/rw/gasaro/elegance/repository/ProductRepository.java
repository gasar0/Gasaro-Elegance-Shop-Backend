package rw.gasaro.elegance.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.Category;
import rw.gasaro.elegance.model.Product;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {
    
    // Check if product exists by product code
    Boolean existsByProductCode(String productCode);
    
    // Find product by product code
    Optional<Product> findByProductCode(String productCode);
    
    // Find products by category
    List<Product> findByCategory(Category category);
    
    // Find products by category with pagination
    Page<Product> findByCategory(Category category, Pageable pageable);
    
    // Find products by price range
    List<Product> findByPriceBetween(Double minPrice, Double maxPrice);
    
    // Find products with stock greater than a value
    List<Product> findByStockQuantityGreaterThan(Integer quantity);
    
    // Find products by size
    List<Product> findBySize(String size);
    
    // Find products by color
    List<Product> findByColor(String color);
    
    // Find all products with sorting
    List<Product> findAll(Sort sort);
    
    // Find all products with pagination
    Page<Product> findAll(Pageable pageable);
}