package com.example.geofence.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.geofence.dto.FenceDto;
import com.example.geofence.entity.GeoFence;
import com.example.geofence.repository.GeoFenceRepository;

import java.util.List;

@RestController
@RequestMapping("/fence")
@CrossOrigin(origins = "http://localhost:3000")
public class FenceController {

    @Autowired
    private GeoFenceRepository geoRepo;
    @PostMapping("/set")
    public ResponseEntity<?> setGeoFence(@RequestBody FenceDto request) {

        // 🧠 Validation (important)
        if (request.getRadius() <= 0) {
            return ResponseEntity.badRequest().body("Radius must be > 0 ❌");
        }

        // ❌ Remove old fence
        geoRepo.deleteAll();

        // ✅ Convert DTO → Entity
        GeoFence fence = new GeoFence();
        fence.setLatitude(request.getLatitude());
        fence.setLongitude(request.getLongitude());
        fence.setRadius(request.getRadius());

        GeoFence savedFence = geoRepo.save(fence);

        return ResponseEntity.ok(savedFence);
    }

    // ✅ Get current fence
    @GetMapping("/current")
    public ResponseEntity<?> getCurrentFence() {
        List<GeoFence> fences = geoRepo.findAll();

        if (fences.isEmpty()) {
            return ResponseEntity.badRequest().body("No fence set ❌");
        }

        return ResponseEntity.ok(fences.get(0));
    }
}