package rw.gasaro.elegance.repository;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.Category;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CategoryRepository extends JpaRepository<Category, UUID> {
    
    // Check if category exists by code
    Boolean existsByCode(String code);
    
    // Check if category exists by name
    Boolean existsByName(String name);
    
    // Find category by code
    Optional<Category> findByCode(String code);
    
    // Find category by name
    Optional<Category> findByName(String name);
    
    // Find all categories with sorting
    List<Category> findAll(Sort sort);
}