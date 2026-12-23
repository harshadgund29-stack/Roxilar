package com.storerating.service;

import com.storerating.dto.OwnerDashboardDto;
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
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class OwnerService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private StoreService storeService;

    public OwnerDashboardDto getOwnerDashboard(String ownerEmail) {
        Optional<User> optionalOwner = userRepository.findByEmail(ownerEmail);
        if (optionalOwner.isEmpty()) {
            throw new IllegalArgumentException("Store owner account not found.");
        }

        User owner = optionalOwner.get();

        // Only fetch stores belonging to the currently logged-in owner
        List<Store> ownedStores = storeRepository.findByOwnerId(owner.getId());
        List<StoreResponseDto> storeDtos = new ArrayList<>();
        List<RatingResponseDto> ratingDtos = new ArrayList<>();
        List<Rating> allRatings = new ArrayList<>();

        // Initialize rating distribution counts for stars 5 down to 1
        Map<Integer, Long> distribution = new LinkedHashMap<>();
        distribution.put(5, 0L);
        distribution.put(4, 0L);
        distribution.put(3, 0L);
        distribution.put(2, 0L);
        distribution.put(1, 0L);

        for (int i = 0; i < ownedStores.size(); i++) {
            Store store = ownedStores.get(i);
            storeDtos.add(storeService.convertToStoreDto(store, null));

            List<Rating> storeRatings = ratingRepository.findByStoreId(store.getId());
            for (int j = 0; j < storeRatings.size(); j++) {
                Rating rating = storeRatings.get(j);
                allRatings.add(rating);
                ratingDtos.add(storeService.convertToRatingDto(rating));

                int stars = rating.getRatingValue();
                Long currentCount = distribution.get(stars);
                if (currentCount != null) {
                    distribution.put(stars, currentCount + 1);
                }
            }
        }

        OwnerDashboardDto dashboard = new OwnerDashboardDto();
        dashboard.setOwnerName(owner.getName());
        dashboard.setTotalOwnedStores(ownedStores.size());
        dashboard.setTotalRatingsReceived(allRatings.size());
        dashboard.setOverallAverageRating(storeService.calculateAverageFromList(allRatings));
        dashboard.setRatingDistribution(distribution);
        dashboard.setStores(storeDtos);
        dashboard.setRatings(ratingDtos);

        return dashboard;
    }
}
