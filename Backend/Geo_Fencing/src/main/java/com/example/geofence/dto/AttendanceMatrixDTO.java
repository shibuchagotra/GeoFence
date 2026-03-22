package com.example.geofence.dto;

import java.time.LocalDate;
import java.util.Map;

public class AttendanceMatrixDTO {

    private String name;
    private LocalDate date;
    private Map<String, String> hours; // <- changed from Integer to String

    // getters & setters

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Map<String, String> getHours() {
        return hours;
    }

    public void setHours(Map<String, String> hours) {
        this.hours = hours;
    }
}