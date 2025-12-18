package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.Category;
import rw.gasaro.elegance.model.Product;
import rw.gasaro.elegance.repository.ProductRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    // CREATE
    public String saveProduct(Product product) {
        if (productRepository.existsByProductCode(product.getProductCode())) {
            return "Product with this code already exists";
        } else {
            productRepository.save(product);
            return "Product saved successfully";
        }
    }
    
    // READ ALL
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    // READ ALL WITH SORTING
    public List<Product> getAllProductsSorted(String sortBy) {
        Sort sort = Sort.by(sortBy).ascending();
        return productRepository.findAll(sort);
    }
    
    // READ ALL WITH PAGINATION
    public Page<Product> getAllProductsWithPagination(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        return productRepository.findAll(pageable);
    }
    
    // READ BY ID
    public Optional<Product> getProductById(UUID id) {
        return productRepository.findById(id);
    }
    
    // READ BY PRODUCT CODE
    public Optional<Product> getProductByCode(String productCode) {
        return productRepository.findByProductCode(productCode);
    }
    
    // READ BY CATEGORY
    public List<Product> getProductsByCategory(Category category) {
        return productRepository.findByCategory(category);
    }
    
    // READ BY PRICE RANGE
    public List<Product> getProductsByPriceRange(Double minPrice, Double maxPrice) {
        return productRepository.findByPriceBetween(minPrice, maxPrice);
    }
    
    // READ AVAILABLE PRODUCTS (stock > 0)
    public List<Product> getAvailableProducts() {
        return productRepository.findByStockQuantityGreaterThan(0);
    }
    
    // UPDATE
    public String updateProduct(UUID id, Product updatedProduct) {
        Optional<Product> existingProduct = productRepository.findById(id);
        
        if (existingProduct.isPresent()) {
            Product product = existingProduct.get();
            product.setName(updatedProduct.getName());
            product.setDescription(updatedProduct.getDescription());
            product.setPrice(updatedProduct.getPrice());
            product.setStockQuantity(updatedProduct.getStockQuantity());
            product.setSize(updatedProduct.getSize());
            product.setColor(updatedProduct.getColor());
            
            productRepository.save(product);
            return "Product updated successfully";
        } else {
            return "Product not found";
        }
    }
    
    // DELETE
    public String deleteProduct(UUID id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return "Product deleted successfully";
        } else {
            return "Product not found";
        }
    }
}