package com.example.geofence.service;

import org.springframework.stereotype.Service;

import com.example.geofence.utils.FaceUtils;

@Service
public class FaceService {

    public boolean matchFace(String stored, String incoming) {
        return FaceUtils.matchFace(stored, incoming);
    }
}