package com.omar.courier.util;

public class PricingUtil {
    private static final double BASE_PRICE = 5.0;
    private static final double PRICE_PER_KM = 2.0;
    private static final double EARTH_RADIUS_KM = 6371.0;

    public static double haversineDistanceKm(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.asin(Math.sqrt(a));
        return EARTH_RADIUS_KM * c;
    }

    public static double calculatePrice(double distanceKm) {
        return BASE_PRICE + (distanceKm * PRICE_PER_KM);
    }

    public static double calculatePriceWithSurge(double distanceKm, double surgeFactor) {
        return calculatePrice(distanceKm) * surgeFactor;
    }
}
