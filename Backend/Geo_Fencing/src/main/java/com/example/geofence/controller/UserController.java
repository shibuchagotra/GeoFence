package com.example.geofence.controller;

import com.example.geofence.dto.UserDto;
import com.example.geofence.dto.AuthDto;
import com.example.geofence.dto.AuthDto;
import com.example.geofence.entity.User;
import com.example.geofence.service.CustomUserDetailsService;
import com.example.geofence.service.UserService;
import com.example.geofence.utils.JWT;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private JWT jwt;

    @Autowired
    private CustomUserDetailsService customUserService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    // ✅ REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            User saved = userService.register(user);

            // 🔄 Convert Entity → DTO
            UserDto dto = userService.convertToDto(saved);

            return ResponseEntity.ok(dto);

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Registration failed: " + e.getMessage());
        }
    }

    // ✅ LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User request) {

        String email = request.getEmail();
        String password = request.getPassword();

        try {
            // 🔐 Authenticate user
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, password)
            );

            UserDetails userDetails = (UserDetails) authentication.getPrincipal();

            // 📦 Fetch full user from DB
            User user = userService.findByEmail(userDetails.getUsername());

            // 🔑 Generate JWT token
            String token = jwt.generateToken(userDetails.getUsername());

            // 🔄 Convert to DTO
            UserDto userDto = userService.convertToDto(user);

            // 📤 Create response
            AuthDto response = new AuthDto();
            response.setToken(token);
            response.setUser(userDto);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(401)
                    .body("Invalid email or password ❌");
        }
    }
}