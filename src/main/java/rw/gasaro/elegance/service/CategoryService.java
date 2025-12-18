package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.Category;
import rw.gasaro.elegance.repository.CategoryRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CategoryService {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    // CREATE
    public String saveCategory(Category category) {
        if (categoryRepository.existsByCode(category.getCode())) {
            return "Category with this code already exists";
        } else if (categoryRepository.existsByName(category.getName())) {
            return "Category with this name already exists";
        } else {
            categoryRepository.save(category);
            return "Category saved successfully";
        }
    }
    
    // READ ALL
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
    
    // READ ALL WITH SORTING
    public List<Category> getAllCategoriesSorted(String sortBy) {
        Sort sort = Sort.by(sortBy).ascending();
        return categoryRepository.findAll(sort);
    }
    
    // READ BY ID
    public Optional<Category> getCategoryById(UUID id) {
        return categoryRepository.findById(id);
    }
    
    // READ BY CODE
    public Optional<Category> getCategoryByCode(String code) {
        return categoryRepository.findByCode(code);
    }
    
    // READ BY NAME
    public Optional<Category> getCategoryByName(String name) {
        return categoryRepository.findByName(name);
    }
    
    // UPDATE
    public String updateCategory(UUID id, Category updatedCategory) {
        Optional<Category> existingCategory = categoryRepository.findById(id);
        
        if (existingCategory.isPresent()) {
            Category category = existingCategory.get();
            category.setName(updatedCategory.getName());
            category.setCode(updatedCategory.getCode());
            category.setDescription(updatedCategory.getDescription());
            
            categoryRepository.save(category);
            return "Category updated successfully";
        } else {
            return "Category not found";
        }
    }
    
    // DELETE
    public String deleteCategory(UUID id) {
        if (categoryRepository.existsById(id)) {
            categoryRepository.deleteById(id);
            return "Category deleted successfully";
        } else {
            return "Category not found";
        }
    }
}