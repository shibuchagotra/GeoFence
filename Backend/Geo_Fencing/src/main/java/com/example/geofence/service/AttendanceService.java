package com.example.geofence.service;

import com.example.geofence.dto.AttendanceMatrixDTO;
import com.example.geofence.entity.*;
import com.example.geofence.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;
import java.time.format.DateTimeFormatter;
@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private GeoFenceRepository geoRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private FaceService faceService;

    

    public String markAttendance(String email, double lat, double lon, String faceData) {

        // 👤 1. Get user
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found ❌"));

        // 🕐 2. Time logic
        LocalDate today = LocalDate.now();
        LocalTime now = LocalTime.now();

        // 12-hour format with AM/PM
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("hh a"); // hh = 12-hour, a = AM/PM
        String time12Hour = now.format(formatter);

        int hour = now.getHour(); // still need 24-hour for logic

        // ⛔ Only 9–4 allowed
        if (hour < 9 || hour > 16) {
            return "Outside class hours ❌ (" + time12Hour + ")";
        }

        // ⛔ Break time (1–2 PM)
        if (hour == 13) {
            return "Break time ❌ (" + time12Hour + ")";
        }

        // ❌ 3. Prevent duplicate per hour
        boolean alreadyMarked = attendanceRepo
                .existsByUserIdAndDateAndHourSlot(user.getId(), today, hour);

        if (alreadyMarked) {
            return "Already marked for this hour ❌ (" + time12Hour + ")";
        }

        // 📸 4. Face check
        if (user.getFaceData() == null) {
            return "No face registered ❌";
        }

        boolean faceMatch = faceService.matchFace(
                user.getFaceData(),
                faceData
        );

        if (!faceMatch) {
            return "Face not matched ❌";
        }

        // 📍 5. Geofence validation
        GeoFence fence = geoRepo.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No geofence set ❌"));

        double distance = calculateDistance(
                lat, lon,
                fence.getLatitude(),
                fence.getLongitude()
        );

        if (distance > fence.getRadius()) {
            return "Outside geofence ❌";
        }

        // ✅ 6. Save attendance
        Attendance a = new Attendance();
        a.setUser(user);
        a.setLatitude(lat);
        a.setLongitude(lon);
        a.setDate(today);
        a.setHourSlot(hour);
        a.setTimestamp(LocalDateTime.now());

        attendanceRepo.save(a);

        return "Attendance marked successfully ✅ (" + time12Hour + ")";
    }

    // 📍 Distance calculation
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {

        final int R = 6371000;

        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);

        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1))
                * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2)
                * Math.sin(lonDistance / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }
    public AttendanceMatrixDTO getUserMatrix(Principal principal, LocalDate date) {

        String email = principal.getName();
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        int[] workingHours = {9, 10, 11, 12, 14, 15, 16};

        List<Attendance> attendanceList =
                attendanceRepo.findByUserIdAndDate(user.getId(), date);

        Map<String, String> map = new LinkedHashMap<>(); // use LinkedHashMap to preserve order

        // default ABSENT
        for (int h : workingHours) {
            map.put(convertTo12Hour(h), "A");
        }

        // mark PRESENT
        for (Attendance a : attendanceList) {
            map.put(convertTo12Hour(a.getHourSlot()), "P");
        }

        AttendanceMatrixDTO dto = new AttendanceMatrixDTO();
        dto.setName(user.getName());
        dto.setDate(date);
        dto.setHours(map);

        return dto;
    }

    public List<AttendanceMatrixDTO> getMatrixByDate(LocalDate date) {

        int[] workingHours = {9, 10, 11, 12, 14, 15, 16};

        List<User> users = userRepo.findByRole("USER");

        List<Attendance> attendanceList = attendanceRepo.findByDate(date);

        List<AttendanceMatrixDTO> result = new ArrayList<>();

        for (User user : users) {

            Map<String, String> map = new LinkedHashMap<>();

            // default ABSENT
            for (int h : workingHours) {
                map.put(convertTo12Hour(h), "A");
            }

            // mark PRESENT
            for (Attendance a : attendanceList) {
                if (a.getUser().getId().equals(user.getId())) {
                    map.put(convertTo12Hour(a.getHourSlot()), "P");
                }
            }

            AttendanceMatrixDTO dto = new AttendanceMatrixDTO();
            dto.setName(user.getName());
            dto.setDate(date);
            dto.setHours(map);

            result.add(dto);
        }

        return result;
    }

    // Helper to convert 24-hour to 12-hour with AM/PM
    private String convertTo12Hour(int hour) {
        String period = (hour < 12 || hour == 24) ? "AM" : "PM";
        int h12 = hour % 12;
        if (h12 == 0) h12 = 12; // handle noon/midnight
        return h12 + " " + period;
    }
}
