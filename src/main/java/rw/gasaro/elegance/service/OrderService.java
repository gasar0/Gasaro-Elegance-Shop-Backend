package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.Order;
import rw.gasaro.elegance.model.OrderStatus;
import rw.gasaro.elegance.model.User;
import rw.gasaro.elegance.repository.OrderRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    // CREATE
    public String saveOrder(Order order) {
        if (orderRepository.existsByOrderNumber(order.getOrderNumber())) {
            return "Order with this number already exists";
        } else {
            orderRepository.save(order);
            return "Order saved successfully";
        }
    }
    
    // READ ALL
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    // READ ALL WITH PAGINATION
    public Page<Order> getAllOrdersWithPagination(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("orderDate").descending());
        return orderRepository.findAll(pageable);
    }
    
    // READ BY ID
    public Optional<Order> getOrderById(UUID id) {
        return orderRepository.findById(id);
    }
    
    // READ BY ORDER NUMBER
    public Optional<Order> getOrderByOrderNumber(String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber);
    }
    
    // READ BY USER
    public List<Order> getOrdersByUser(User user) {
        return orderRepository.findByUser(user);
    }
    
    // READ BY STATUS
    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status);
    }
    
    // READ BY DATE RANGE
    public List<Order> getOrdersByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return orderRepository.findByOrderDateBetween(startDate, endDate);
    }
    
    // UPDATE
    public String updateOrder(UUID id, Order updatedOrder) {
        Optional<Order> existingOrder = orderRepository.findById(id);
        
        if (existingOrder.isPresent()) {
            Order order = existingOrder.get();
            order.setStatus(updatedOrder.getStatus());
            order.setTotalAmount(updatedOrder.getTotalAmount());
            order.setDeliveryAddress(updatedOrder.getDeliveryAddress());
            
            orderRepository.save(order);
            return "Order updated successfully";
        } else {
            return "Order not found";
        }
    }
    
    // UPDATE ORDER STATUS
    public String updateOrderStatus(UUID id, OrderStatus status) {
        Optional<Order> existingOrder = orderRepository.findById(id);
        
        if (existingOrder.isPresent()) {
            Order order = existingOrder.get();
            order.setStatus(status);
            
            orderRepository.save(order);
            return "Order status updated successfully";
        } else {
            return "Order not found";
        }
    }
    
    // DELETE
    public String deleteOrder(UUID id) {
        if (orderRepository.existsById(id)) {
            orderRepository.deleteById(id);
            return "Order deleted successfully";
        } else {
            return "Order not found";
        }
    }
}