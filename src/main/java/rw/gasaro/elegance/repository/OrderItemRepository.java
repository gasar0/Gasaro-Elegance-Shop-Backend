package rw.gasaro.elegance.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.Order;
import rw.gasaro.elegance.model.OrderItem;
import rw.gasaro.elegance.model.Product;

import java.util.List;
import java.util.UUID;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, UUID> {
    
    // Find order items by order
    List<OrderItem> findByOrder(Order order);
    
    // Find order items by product
    List<OrderItem> findByProduct(Product product);
    
    // Check if order item exists for a product
    Boolean existsByProduct(Product product);
}