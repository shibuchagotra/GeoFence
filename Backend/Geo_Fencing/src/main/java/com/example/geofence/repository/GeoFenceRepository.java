package com.example.geofence.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.geofence.entity.GeoFence;

public interface GeoFenceRepository extends JpaRepository<GeoFence, Long> {

}
