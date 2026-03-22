package com.example.geofence.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class GeoFence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double latitude;
    private double longitude;
    private double radius;

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
		this.latitude = latitude;
	}

	public void setLongitude(double longitude) {
		this.longitude = longitude;
	}

	public void setRadius(double radius) {
		this.radius = radius;
	}

	public double getLongitude() {
        return longitude;
    }

    public double getRadius() {
        return radius;
    }
}