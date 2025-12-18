package rw.gasaro.elegance.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import rw.gasaro.elegance.model.Order;
import rw.gasaro.elegance.model.OrderItem;
import rw.gasaro.elegance.model.Product;
import rw.gasaro.elegance.service.OrderItemService;
import rw.gasaro.elegance.service.OrderService;
import rw.gasaro.elegance.service.ProductService;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping(value = "/api/orderItem")
public class OrderItemController {
    
    @Autowired
    private OrderItemService orderItemService;
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private ProductService productService;
    
    // CREATE
    @PostMapping(value = "/save", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> saveOrderItem(@RequestBody OrderItem orderItem) {
        String response = orderItemService.saveOrderItem(orderItem);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    
    // READ ALL
    @GetMapping(value = "/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<OrderItem>> getAllOrderItems() {
        List<OrderItem> orderItems = orderItemService.getAllOrderItems();
        return new ResponseEntity<>(orderItems, HttpStatus.OK);
    }
    
    // READ BY ID
    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getOrderItemById(@PathVariable UUID id) {
        Optional<OrderItem> orderItem = orderItemService.getOrderItemById(id);
        
        if (orderItem.isPresent()) {
            return new ResponseEntity<>(orderItem.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Order item not found", HttpStatus.NOT_FOUND);
        }
    }
    
    // READ BY ORDER ID
    @GetMapping(value = "/order/{orderId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getOrderItemsByOrder(@PathVariable UUID orderId) {
        Optional<Order> order = orderService.getOrderById(orderId);
        
        if (order.isPresent()) {
            List<OrderItem> orderItems = orderItemService.getOrderItemsByOrder(order.get());
            return new ResponseEntity<>(orderItems, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Order not found", HttpStatus.NOT_FOUND);
        }
    }
    
    // READ BY PRODUCT ID
    @GetMapping(value = "/product/{productId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getOrderItemsByProduct(@PathVariable UUID productId) {
        Optional<Product> product = productService.getProductById(productId);
        
        if (product.isPresent()) {
            List<OrderItem> orderItems = orderItemService.getOrderItemsByProduct(product.get());
            return new ResponseEntity<>(orderItems, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Product not found", HttpStatus.NOT_FOUND);
        }
    }
    
    // UPDATE
    @PutMapping(value = "/update/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateOrderItem(@PathVariable UUID id, @RequestBody OrderItem orderItem) {
        String response = orderItemService.updateOrderItem(id, orderItem);
        
        if (response.equals("Order item updated successfully")) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
    
    // DELETE
    @DeleteMapping(value = "/delete/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> deleteOrderItem(@PathVariable UUID id) {
        String response = orderItemService.deleteOrderItem(id);
        
        if (response.equals("Order item deleted successfully")) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
}