package com.example.geofence.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📍 Location
    private double latitude;
    private double longitude;

    // 📅 Date (for daily grouping)
    private LocalDate date;

    // 🕐 Hour slot (9, 10, 11...)
    private int hourSlot;

    // ⏱️ Exact timestamp
    private LocalDateTime timestamp;

    // 👤 User relation
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // ================= GETTERS & SETTERS =================

    public Long getId() {
        return id;
    }

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public double getLongitude() {
        return longitude;
    }

    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public int getHourSlot() {
        return hourSlot;
    }

    public void setHourSlot(int hourSlot) {
        this.hourSlot = hourSlot;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}