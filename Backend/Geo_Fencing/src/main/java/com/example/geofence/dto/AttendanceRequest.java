package com.example.geofence.dto;

public class AttendanceRequest {

    private double latitude;
    private double longitude;
    private String photo; // base64 image

    // ===== GETTERS & SETTERS =====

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

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }
}