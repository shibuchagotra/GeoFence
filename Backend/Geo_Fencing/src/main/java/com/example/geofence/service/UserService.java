package com.example.geofence.service;

import com.example.geofence.dto.UserDto;
import com.example.geofence.entity.User;
import com.example.geofence.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    
    public UserDto convertToDto(User user) {
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        return dto;
    }
    // 🔹 Register new user
    public User register(User user) {

        // ✅ Default role
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }
        user.setRole(user.getRole().toUpperCase());

        if ("USER".equals(user.getRole())) {
            if (user.getFaceData() == null || user.getFaceData().isEmpty()) {
                throw new RuntimeException("Face data required for users");
            }
        }

        if ("ADMIN".equals(user.getRole())) {
            user.setFaceData(null);
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepo.save(user);
    }
    

    public User findByEmail(String email) {
        return userRepo.findByEmail(email)
                .orElse(null); 
    }
    
}