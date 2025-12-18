package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.Order;
import rw.gasaro.elegance.model.OrderItem;
import rw.gasaro.elegance.model.Product;
import rw.gasaro.elegance.repository.OrderItemRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderItemService {
    
    @Autowired
    private OrderItemRepository orderItemRepository;
    
    // CREATE
    public String saveOrderItem(OrderItem orderItem) {
        orderItemRepository.save(orderItem);
        return "Order item saved successfully";
    }
    
    // READ ALL
    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }
    
    // READ BY ID
    public Optional<OrderItem> getOrderItemById(UUID id) {
        return orderItemRepository.findById(id);
    }
    
    // READ BY ORDER
    public List<OrderItem> getOrderItemsByOrder(Order order) {
        return orderItemRepository.findByOrder(order);
    }
    
    // READ BY PRODUCT
    public List<OrderItem> getOrderItemsByProduct(Product product) {
        return orderItemRepository.findByProduct(product);
    }
    
    // UPDATE
    public String updateOrderItem(UUID id, OrderItem updatedOrderItem) {
        Optional<OrderItem> existingOrderItem = orderItemRepository.findById(id);
        
        if (existingOrderItem.isPresent()) {
            OrderItem orderItem = existingOrderItem.get();
            orderItem.setQuantity(updatedOrderItem.getQuantity());
            orderItem.setPrice(updatedOrderItem.getPrice());
            orderItem.setSubtotal(updatedOrderItem.getSubtotal());
            
            orderItemRepository.save(orderItem);
            return "Order item updated successfully";
        } else {
            return "Order item not found";
        }
    }
    
    // DELETE
    public String deleteOrderItem(UUID id) {
        if (orderItemRepository.existsById(id)) {
            orderItemRepository.deleteById(id);
            return "Order item deleted successfully";
        } else {
            return "Order item not found";
        }
    }
}