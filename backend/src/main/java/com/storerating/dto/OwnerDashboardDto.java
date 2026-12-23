package com.storerating.dto;

import java.util.List;
import java.util.Map;

public class OwnerDashboardDto {

    private String ownerName;
    private int totalOwnedStores;
    private double overallAverageRating;
    private long totalRatingsReceived;
    private Map<Integer, Long> ratingDistribution;
    private List<StoreResponseDto> stores;
    private List<RatingResponseDto> ratings;

    public OwnerDashboardDto() {
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public int getTotalOwnedStores() {
        return totalOwnedStores;
    }

    public void setTotalOwnedStores(int totalOwnedStores) {
        this.totalOwnedStores = totalOwnedStores;
    }

    public double getOverallAverageRating() {
        return overallAverageRating;
    }

    public void setOverallAverageRating(double overallAverageRating) {
        this.overallAverageRating = overallAverageRating;
    }

    public long getTotalRatingsReceived() {
        return totalRatingsReceived;
    }

    public void setTotalRatingsReceived(long totalRatingsReceived) {
        this.totalRatingsReceived = totalRatingsReceived;
    }

    public Map<Integer, Long> getRatingDistribution() {
        return ratingDistribution;
    }

    public void setRatingDistribution(Map<Integer, Long> ratingDistribution) {
        this.ratingDistribution = ratingDistribution;
    }

    public List<StoreResponseDto> getStores() {
        return stores;
    }

    public void setStores(List<StoreResponseDto> stores) {
        this.stores = stores;
    }

    public List<RatingResponseDto> getRatings() {
        return ratings;
    }

    public void setRatings(List<RatingResponseDto> ratings) {
        this.ratings = ratings;
    }
}
