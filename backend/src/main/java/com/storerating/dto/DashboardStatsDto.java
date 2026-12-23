package com.storerating.dto;

public class DashboardStatsDto {

    private long totalUsers;
    private long totalStores;
    private long totalRatings;
    private long totalAdmins;
    private long totalNormalUsers;
    private long totalStoreOwners;

    public DashboardStatsDto() {
    }

    public DashboardStatsDto(long totalUsers, long totalStores, long totalRatings,
                             long totalAdmins, long totalNormalUsers, long totalStoreOwners) {
        this.totalUsers = totalUsers;
        this.totalStores = totalStores;
        this.totalRatings = totalRatings;
        this.totalAdmins = totalAdmins;
        this.totalNormalUsers = totalNormalUsers;
        this.totalStoreOwners = totalStoreOwners;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalStores() {
        return totalStores;
    }

    public void setTotalStores(long totalStores) {
        this.totalStores = totalStores;
    }

    public long getTotalRatings() {
        return totalRatings;
    }

    public void setTotalRatings(long totalRatings) {
        this.totalRatings = totalRatings;
    }

    public long getTotalAdmins() {
        return totalAdmins;
    }

    public void setTotalAdmins(long totalAdmins) {
        this.totalAdmins = totalAdmins;
    }

    public long getTotalNormalUsers() {
        return totalNormalUsers;
    }

    public void setTotalNormalUsers(long totalNormalUsers) {
        this.totalNormalUsers = totalNormalUsers;
    }

    public long getTotalStoreOwners() {
        return totalStoreOwners;
    }

    public void setTotalStoreOwners(long totalStoreOwners) {
        this.totalStoreOwners = totalStoreOwners;
    }
}
