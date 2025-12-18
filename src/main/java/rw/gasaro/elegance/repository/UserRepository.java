package rw.gasaro.elegance.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.User;
import rw.gasaro.elegance.model.UserRole;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    // Check if user exists by email
    Boolean existsByEmail(String email);
    
    // Find user by email
    Optional<User> findByEmail(String email);
    
    // Find users by role
    List<User> findByRole(UserRole role);
    
    // Find users by location province
    List<User> findByLocationProvince(String province);
    
    // Find users by location province code
    List<User> findByLocationProvinceCode(String provinceCode);
    
    // Find users with pagination
    Page<User> findAll(Pageable pageable);
    
    // Find users by role with pagination
    Page<User> findByRole(UserRole role, Pageable pageable);
}