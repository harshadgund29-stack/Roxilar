package com.storerating.service;

import com.storerating.dto.RatingRequest;
import com.storerating.dto.RatingResponseDto;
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
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private StoreService storeService;

    public RatingResponseDto submitOrUpdateRating(String userEmail, Long storeId, RatingRequest request) {
        if (request.getRatingValue() < 1 || request.getRatingValue() > 5) {
            throw new IllegalArgumentException("Rating value must be between 1 and 5.");
        }

        Optional<User> optionalUser = userRepository.findByEmail(userEmail);
        if (optionalUser.isEmpty()) {
            throw new IllegalArgumentException("User not found.");
        }

        Optional<Store> optionalStore = storeRepository.findById(storeId);
        if (optionalStore.isEmpty()) {
            throw new IllegalArgumentException("Store not found with ID: " + storeId);
        }

        User user = optionalUser.get();
        Store store = optionalStore.get();

        // Check if this user has already rated this store
        Optional<Rating> existingRatingOpt = ratingRepository.findByUserIdAndStoreId(user.getId(), store.getId());
        Rating rating;

        if (existingRatingOpt.isPresent()) {
            // Update the existing rating
            rating = existingRatingOpt.get();
            rating.setRatingValue(request.getRatingValue());
            rating.setComment(cleanComment(request.getComment()));
        } else {
            // Create a new rating
            rating = new Rating();
            rating.setUser(user);
            rating.setStore(store);
            rating.setRatingValue(request.getRatingValue());
            rating.setComment(cleanComment(request.getComment()));
        }

        Rating savedRating = ratingRepository.save(rating);
        return storeService.convertToRatingDto(savedRating);
    }

    public List<RatingResponseDto> getMyRatings(String userEmail) {
        Optional<User> optionalUser = userRepository.findByEmail(userEmail);
        if (optionalUser.isEmpty()) {
            throw new IllegalArgumentException("User not found.");
        }

        List<Rating> ratings = ratingRepository.findByUserId(optionalUser.get().getId());
        List<RatingResponseDto> result = new ArrayList<>();

        for (int i = 0; i < ratings.size(); i++) {
            result.add(storeService.convertToRatingDto(ratings.get(i)));
        }

        return result;
    }

    public void deleteMyRating(String userEmail, Long storeId) {
        Optional<User> optionalUser = userRepository.findByEmail(userEmail);
        if (optionalUser.isEmpty()) {
            throw new IllegalArgumentException("User not found.");
        }

        Optional<Rating> existingRating = ratingRepository.findByUserIdAndStoreId(optionalUser.get().getId(), storeId);
        if (existingRating.isEmpty()) {
            throw new IllegalArgumentException("Rating not found for this store.");
        }

        ratingRepository.delete(existingRating.get());
    }

    private String cleanComment(String comment) {
        if (comment == null) {
            return "";
        }
        return comment.trim();
    }
}
