package rw.gasaro.elegance.dto;

import java.util.List;
import java.util.UUID;

public class PlaceOrderRequest {
    
    private UUID userId;
    private String deliveryAddress;
    private List<OrderItemRequest> items;
    
    // Inner class for order items
    public static class OrderItemRequest {
        private UUID productId;
        private Integer quantity;
        
        public OrderItemRequest() {
        }
        
        public UUID getProductId() {
            return productId;
        }
        
        public void setProductId(UUID productId) {
            this.productId = productId;
        }
        
        public Integer getQuantity() {
            return quantity;
        }
        
        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }
    
    // Constructors
    public PlaceOrderRequest() {
    }
    
    // Getters and Setters
    public UUID getUserId() {
        return userId;
    }
    
    public void setUserId(UUID userId) {
        this.userId = userId;
    }
    
    public String getDeliveryAddress() {
        return deliveryAddress;
    }
    
    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }
    
    public List<OrderItemRequest> getItems() {
        return items;
    }
    
    public void setItems(List<OrderItemRequest> items) {
        this.items = items;
    }
}