package com.example.geofence.controller;

import com.example.geofence.entity.Attendance;
import com.example.geofence.entity.User;
import com.example.geofence.repository.UserRepository;
import com.example.geofence.service.AttendanceService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {

    @Autowired
    private AttendanceService service;

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/mark")
    public ResponseEntity<?> punch(@RequestBody Map<String, Object> body, Principal principal) {

        double lat = Double.parseDouble(body.get("latitude").toString());
        double lon = Double.parseDouble(body.get("longitude").toString());
        String faceData = body.get("faceData").toString();
   
        if (principal == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }

        String result = service.markAttendance(principal.getName(), lat, lon,faceData);
        return ResponseEntity.ok(result);
    }
    
    @GetMapping("/admin/matrix")
    public ResponseEntity<?> getMatrixByDate(
            @RequestParam String date) {

        LocalDate parsedDate = LocalDate.parse(date);

        return ResponseEntity.ok(
            service.getMatrixByDate(parsedDate)
        );
    }
    @GetMapping("/user/matrix")
    public ResponseEntity<?> getUserMatrix(
            @RequestParam String date,
            Principal principal) {

        LocalDate parsedDate = LocalDate.parse(date);

        return ResponseEntity.ok(
           service.getUserMatrix(principal, parsedDate)
        );
    }
}