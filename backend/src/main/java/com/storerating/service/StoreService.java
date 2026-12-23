package com.storerating.service;

import com.storerating.dto.RatingResponseDto;
import com.storerating.dto.StoreResponseDto;
import com.storerating.entity.Rating;
import com.storerating.entity.Store;
import com.storerating.entity.User;
import com.storerating.repository.RatingRepository;
import com.storerating.repository.StoreRepository;
import com.storerating.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class StoreService {

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private UserRepository userRepository;

    public List<StoreResponseDto> getAllStores(String search, String address, String email, String currentUserEmail) {
        List<Store> allStores = storeRepository.findAll();
        List<StoreResponseDto> result = new ArrayList<>();

        User currentUser = null;
        if (currentUserEmail != null) {
            Optional<User> optUser = userRepository.findByEmail(currentUserEmail);
            if (optUser.isPresent()) {
                currentUser = optUser.get();
            }
        }

        for (int i = 0; i < allStores.size(); i++) {
            Store store = allStores.get(i);

            if (!matchesFilter(store.getName(), search)) {
                continue;
            }
            if (!matchesFilter(store.getAddress(), address)) {
                continue;
            }
            if (!matchesFilter(store.getEmail(), email)) {
                continue;
            }

            result.add(convertToStoreDto(store, currentUser));
        }

        return result;
    }

    public StoreResponseDto getStoreById(Long storeId, String currentUserEmail) {
        Optional<Store> optionalStore = storeRepository.findById(storeId);
        if (optionalStore.isEmpty()) {
            throw new IllegalArgumentException("Store not found with ID: " + storeId);
        }

        User currentUser = null;
        if (currentUserEmail != null) {
            Optional<User> optUser = userRepository.findByEmail(currentUserEmail);
            if (optUser.isPresent()) {
                currentUser = optUser.get();
            }
        }

        return convertToStoreDto(optionalStore.get(), currentUser);
    }

    public List<RatingResponseDto> getRatingsForStore(Long storeId) {
        if (!storeRepository.existsById(storeId)) {
            throw new IllegalArgumentException("Store not found with ID: " + storeId);
        }

        List<Rating> ratings = ratingRepository.findByStoreId(storeId);
        List<RatingResponseDto> result = new ArrayList<>();

        for (int i = 0; i < ratings.size(); i++) {
            result.add(convertToRatingDto(ratings.get(i)));
        }

        return result;
    }

    public double calculateAverageRating(Long storeId) {
        List<Rating> ratings = ratingRepository.findByStoreId(storeId);
        if (ratings.isEmpty()) {
            return 0.0;
        }

        int sum = 0;
        for (int i = 0; i < ratings.size(); i++) {
            sum = sum + ratings.get(i).getRatingValue();
        }

        double average = (double) sum / ratings.size();
        // Round to 2 decimal places
        return Math.round(average * 100.0) / 100.0;
    }

    public StoreResponseDto convertToStoreDto(Store store, User currentUser) {
        StoreResponseDto dto = new StoreResponseDto();
        dto.setId(store.getId());
        dto.setName(store.getName());
        dto.setEmail(store.getEmail());
        dto.setAddress(store.getAddress());
        dto.setCreatedAt(store.getCreatedAt());

        if (store.getOwner() != null) {
            dto.setOwnerId(store.getOwner().getId());
            dto.setOwnerName(store.getOwner().getName());
        } else {
            dto.setOwnerName("Unassigned");
        }

        List<Rating> storeRatings = ratingRepository.findByStoreId(store.getId());
        dto.setTotalRatings(storeRatings.size());
        dto.setAverageRating(calculateAverageFromList(storeRatings));

        if (currentUser != null) {
            Optional<Rating> userRating = ratingRepository.findByUserIdAndStoreId(currentUser.getId(), store.getId());
            if (userRating.isPresent()) {
                dto.setUserRating(userRating.get().getRatingValue());
                dto.setUserComment(userRating.get().getComment());
            }
        }

        return dto;
    }

    public RatingResponseDto convertToRatingDto(Rating rating) {
        RatingResponseDto dto = new RatingResponseDto();
        dto.setId(rating.getId());
        dto.setStoreId(rating.getStore().getId());
        dto.setStoreName(rating.getStore().getName());
        dto.setUserId(rating.getUser().getId());
        dto.setUserName(rating.getUser().getName());
        dto.setUserEmail(rating.getUser().getEmail());
        dto.setRatingValue(rating.getRatingValue());
        dto.setComment(rating.getComment());
        dto.setCreatedAt(rating.getCreatedAt());
        dto.setUpdatedAt(rating.getUpdatedAt());
        return dto;
    }

    public double calculateAverageFromList(List<Rating> ratings) {
        if (ratings == null || ratings.isEmpty()) {
            return 0.0;
        }
        int total = 0;
        for (int i = 0; i < ratings.size(); i++) {
            total = total + ratings.get(i).getRatingValue();
        }
        double average = (double) total / ratings.size();
        return Math.round(average * 100.0) / 100.0;
    }

    private boolean matchesFilter(String fieldValue, String filterText) {
        if (filterText == null || filterText.trim().isEmpty()) {
            return true;
        }
        if (fieldValue == null) {
            return false;
        }
        return fieldValue.toLowerCase().contains(filterText.trim().toLowerCase());
    }
}
