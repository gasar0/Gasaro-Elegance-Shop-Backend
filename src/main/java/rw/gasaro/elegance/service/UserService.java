package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.User;
import rw.gasaro.elegance.model.UserRole;
import rw.gasaro.elegance.repository.UserRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    // CREATE
    public String saveUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return "User with this email already exists";
        } else {
            userRepository.save(user);
            return "User registered successfully";
        }
    }
    
    // READ ALL
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    // READ ALL WITH PAGINATION
    public Page<User> getAllUsersWithPagination(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("firstName").ascending());
        return userRepository.findAll(pageable);
    }
    
    // READ BY ID
    public Optional<User> getUserById(UUID id) {
        return userRepository.findById(id);
    }
    
    // READ BY EMAIL
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    // READ BY ROLE
    public List<User> getUsersByRole(UserRole role) {
        return userRepository.findByRole(role);
    }
    
    // READ BY PROVINCE
    public List<User> getUsersByProvince(String province) {
        return userRepository.findByLocationProvince(province);
    }
    
    // READ BY PROVINCE CODE
    public List<User> getUsersByProvinceCode(String provinceCode) {
        return userRepository.findByLocationProvinceCode(provinceCode);
    }
    
    // UPDATE
    public String updateUser(UUID id, User updatedUser) {
        Optional<User> existingUser = userRepository.findById(id);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setFirstName(updatedUser.getFirstName());
            user.setLastName(updatedUser.getLastName());
            user.setPhoneNumber(updatedUser.getPhoneNumber());
            user.setRole(updatedUser.getRole());
            
            userRepository.save(user);
            return "User updated successfully";
        } else {
            return "User not found";
        }
    }
    
    // DELETE
    public String deleteUser(UUID id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return "User deleted successfully";
        } else {
            return "User not found";
        }
    }
}