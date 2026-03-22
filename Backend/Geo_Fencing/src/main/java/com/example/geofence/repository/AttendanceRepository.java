package com.example.geofence.repository;

import com.example.geofence.entity.Attendance;
import com.example.geofence.entity.User; // 🔥 IMPORTANT
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.time.LocalDate;
import java.time.LocalDateTime; // 🔥 IMPORTANT

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByDate(LocalDate date);
    boolean existsByUserIdAndDateAndHourSlot(Long userId, LocalDate date, int hourSlot);
    List<Attendance> findByUserIdAndDate(Long userId, LocalDate date);
   
}