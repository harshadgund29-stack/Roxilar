package com.storerating;

import com.storerating.entity.Rating;
import com.storerating.entity.Store;
import com.storerating.entity.User;
import com.storerating.repository.RatingRepository;
import com.storerating.service.StoreService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Collections;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class RatingCalculationTest {

    @Mock
    private RatingRepository ratingRepository;

    @InjectMocks
    private StoreService storeService;

    @Test
    public void testCalculateAverageRatingWithValues() {
        Store store = new Store();
        store.setId(1L);

        User user1 = new User();
        User user2 = new User();
        User user3 = new User();

        Rating r1 = new Rating(5, "Great", user1, store);
        Rating r2 = new Rating(4, "Good", user2, store);
        Rating r3 = new Rating(4, "Nice", user3, store);

        when(ratingRepository.findByStoreId(1L)).thenReturn(Arrays.asList(r1, r2, r3));

        double avg = storeService.calculateAverageRating(1L);
        assertEquals(4.33, avg);
    }

    @Test
    public void testCalculateAverageRatingWhenEmpty() {
        when(ratingRepository.findByStoreId(2L)).thenReturn(Collections.emptyList());

        double avg = storeService.calculateAverageRating(2L);
        assertEquals(0.0, avg);
    }
}
