package rw.gasaro.elegance.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.Order;
import rw.gasaro.elegance.model.OrderStatus;
import rw.gasaro.elegance.model.User;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrderRepository extends JpaRepository<Order, UUID> {
    
    // Check if order exists by order number
    Boolean existsByOrderNumber(String orderNumber);
    
    // Find order by order number
    Optional<Order> findByOrderNumber(String orderNumber);
    
    // Find orders by user
    List<Order> findByUser(User user);
    
    // Find orders by user with pagination
    Page<Order> findByUser(User user, Pageable pageable);
    
    // Find orders by status
    List<Order> findByStatus(OrderStatus status);
    
    // Find orders by status with pagination
    Page<Order> findByStatus(OrderStatus status, Pageable pageable);
    
    // Find orders by date range
    List<Order> findByOrderDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    // Find orders by user and status
    List<Order> findByUserAndStatus(User user, OrderStatus status);
}