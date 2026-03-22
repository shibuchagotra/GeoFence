package com.example.geofence.utils;

import org.opencv.core.*;
import org.opencv.imgcodecs.Imgcodecs;
import org.opencv.imgproc.Imgproc;
import java.util.Base64;

public class FaceUtils {

    static {
        nu.pattern.OpenCV.loadLocally();
    }

    public static boolean matchFace(String storedBase64, String incomingBase64) {

        Mat img1 = base64ToMat(storedBase64);
        Mat img2 = base64ToMat(incomingBase64);

        if (img1.empty() || img2.empty()) {
            return false;
        }

        // 🔥 Resize
        Size size = new Size(150, 150);
        Imgproc.resize(img1, img1, size);
        Imgproc.resize(img2, img2, size);

        // 🔥 Convert to grayscale
        Imgproc.cvtColor(img1, img1, Imgproc.COLOR_BGR2GRAY);
        Imgproc.cvtColor(img2, img2, Imgproc.COLOR_BGR2GRAY);

        // 🔥 Normalize lighting
        Imgproc.equalizeHist(img1, img1);
        Imgproc.equalizeHist(img2, img2);

        // 🔥 Reduce noise
        Imgproc.GaussianBlur(img1, img1, new Size(5, 5), 0);
        Imgproc.GaussianBlur(img2, img2, new Size(5, 5), 0);

        // 🔥 Difference
        Mat diff = new Mat();
        Core.absdiff(img1, img2, diff);

        Scalar mean = Core.mean(diff);
        double score = mean.val[0];

        System.out.println("Face similarity score: " + score);

        // 🔥 Better threshold
        return score < 25;
    }

    private static Mat base64ToMat(String base64) {
        try {
            String clean = base64.contains(",") ? base64.split(",")[1] : base64;
            byte[] data = Base64.getDecoder().decode(clean);
            return Imgcodecs.imdecode(new MatOfByte(data), Imgcodecs.IMREAD_COLOR);
        } catch (Exception e) {
            return new Mat();
        }
    }
}