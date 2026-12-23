package com.storerating.config;

import com.storerating.entity.Rating;
import com.storerating.entity.Role;
import com.storerating.entity.Store;
import com.storerating.entity.User;
import com.storerating.repository.RatingRepository;
import com.storerating.repository.StoreRepository;
import com.storerating.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Seed initial sample records only when database is empty
        if (userRepository.count() > 0) {
            return;
        }

        // Sample Admin Account
        User admin = new User(
                "System Administrator",
                "admin@storerating.com",
                passwordEncoder.encode("Admin@123"),
                "MG Road, Pune, Maharashtra",
                Role.SYSTEM_ADMIN
        );
        admin = userRepository.save(admin);

        // Sample Store Owner Accounts
        User owner1 = new User(
                "Rajesh Sharma",
                "owner1@storerating.com",
                passwordEncoder.encode("Owner@123"),
                "FC Road, Pune, Maharashtra",
                Role.STORE_OWNER
        );
        owner1 = userRepository.save(owner1);

        User owner2 = new User(
                "Priya Deshmukh",
                "owner2@storerating.com",
                passwordEncoder.encode("Owner@123"),
                "Kothrud, Pune, Maharashtra",
                Role.STORE_OWNER
        );
        owner2 = userRepository.save(owner2);

        // Sample Normal User Accounts
        User user1 = new User(
                "Amit Patil",
                "user1@storerating.com",
                passwordEncoder.encode("User@123"),
                "Katraj, Pune, Maharashtra",
                Role.NORMAL_USER
        );
        user1 = userRepository.save(user1);

        User user2 = new User(
                "Sneha Kulkarni",
                "user2@storerating.com",
                passwordEncoder.encode("User@123"),
                "Baner, Pune, Maharashtra",
                Role.NORMAL_USER
        );
        user2 = userRepository.save(user2);

        // Sample Stores
        Store store1 = new Store(
                "FreshMart Supermarket",
                "contact@freshmart.com",
                "JM Road, Shivajinagar, Pune",
                owner1
        );
        store1 = storeRepository.save(store1);

        Store store2 = new Store(
                "TechZone Electronics",
                "sales@techzone.com",
                "Paud Road, Kothrud, Pune",
                owner2
        );
        store2 = storeRepository.save(store2);

        Store store3 = new Store(
                "Sunrise Book Corner",
                "hello@sunrisebooks.com",
                "Appa Balwant Chowk, Pune",
                owner1
        );
        store3 = storeRepository.save(store3);

        // Sample Ratings
        ratingRepository.save(new Rating(5, "Great quality groceries and helpful staff.", user1, store1));
        ratingRepository.save(new Rating(4, "Good variety, slightly crowded on weekends.", user2, store1));
        ratingRepository.save(new Rating(4, "Reasonable prices and genuine electronics.", user1, store2));
        ratingRepository.save(new Rating(5, "Loved the fast service and friendly owner.", user2, store2));
        ratingRepository.save(new Rating(3, "Nice book collection, could add more tech books.", user1, store3));

        System.out.println("Sample data initialized successfully.");
    }
}
