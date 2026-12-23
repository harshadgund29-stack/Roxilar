package com.storerating.service;

import com.storerating.dto.CreateStoreRequest;
import com.storerating.dto.CreateUserRequest;
import com.storerating.dto.DashboardStatsDto;
import com.storerating.dto.StoreResponseDto;
import com.storerating.dto.UserResponseDto;
import com.storerating.entity.Rating;
import com.storerating.entity.Role;
import com.storerating.entity.Store;
import com.storerating.entity.User;
import com.storerating.repository.RatingRepository;
import com.storerating.repository.StoreRepository;
import com.storerating.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private StoreService storeService;

    public DashboardStatsDto getDashboardStats() {
        long totalUsers = userRepository.count();
        long totalStores = storeRepository.count();
        long totalRatings = ratingRepository.count();
        long totalAdmins = userRepository.countByRole(Role.SYSTEM_ADMIN);
        long totalNormalUsers = userRepository.countByRole(Role.NORMAL_USER);
        long totalStoreOwners = userRepository.countByRole(Role.STORE_OWNER);

        return new DashboardStatsDto(
                totalUsers,
                totalStores,
                totalRatings,
                totalAdmins,
                totalNormalUsers,
                totalStoreOwners
        );
    }

    public UserResponseDto addUser(CreateUserRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("A user with this email already exists.");
        }

        Role role;
        try {
            role = Role.valueOf(request.getRole().trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid role. Allowed values: SYSTEM_ADMIN, NORMAL_USER, STORE_OWNER.");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAddress(request.getAddress().trim());
        user.setRole(role);

        User saved = userRepository.save(user);
        return convertToUserDto(saved);
    }

    public List<UserResponseDto> getUsers(String name, String email, String address, String role) {
        List<User> allUsers = userRepository.findAll();
        List<UserResponseDto> result = new ArrayList<>();

        for (int i = 0; i < allUsers.size(); i++) {
            User user = allUsers.get(i);

            if (!matchesText(user.getName(), name)) {
                continue;
            }
            if (!matchesText(user.getEmail(), email)) {
                continue;
            }
            if (!matchesText(user.getAddress(), address)) {
                continue;
            }
            if (role != null && !role.trim().isEmpty()) {
                if (!user.getRole().name().equalsIgnoreCase(role.trim())) {
                    continue;
                }
            }

            result.add(convertToUserDto(user));
        }

        return result;
    }

    public UserResponseDto getUserById(Long id) {
        Optional<User> optionalUser = userRepository.findById(id);
        if (optionalUser.isEmpty()) {
            throw new IllegalArgumentException("User not found with ID: " + id);
        }
        return convertToUserDto(optionalUser.get());
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new IllegalArgumentException("User not found with ID: " + id);
        }
        userRepository.deleteById(id);
    }

    public StoreResponseDto addStore(CreateStoreRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        if (storeRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("A store with this email already exists.");
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            Optional<User> optionalOwner = userRepository.findById(request.getOwnerId());
            if (optionalOwner.isEmpty()) {
                throw new IllegalArgumentException("Selected store owner not found.");
            }
            owner = optionalOwner.get();
            if (owner.getRole() != Role.STORE_OWNER) {
                throw new IllegalArgumentException("Selected user must have the STORE_OWNER role.");
            }
        }

        Store store = new Store();
        store.setName(request.getName().trim());
        store.setEmail(normalizedEmail);
        store.setAddress(request.getAddress().trim());
        store.setOwner(owner);

        Store saved = storeRepository.save(store);
        return storeService.convertToStoreDto(saved, null);
    }

    public void deleteStore(Long storeId) {
        if (!storeRepository.existsById(storeId)) {
            throw new IllegalArgumentException("Store not found with ID: " + storeId);
        }
        storeRepository.deleteById(storeId);
    }

    public UserResponseDto convertToUserDto(User user) {
        UserResponseDto dto = new UserResponseDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getAddress(),
                user.getRole().name(),
                user.getCreatedAt()
        );

        if (user.getRole() == Role.STORE_OWNER) {
            List<Store> ownedStores = storeRepository.findByOwnerId(user.getId());
            List<Rating> allOwnerRatings = new ArrayList<>();
            for (int i = 0; i < ownedStores.size(); i++) {
                List<Rating> storeRatings = ratingRepository.findByStoreId(ownedStores.get(i).getId());
                allOwnerRatings.addAll(storeRatings);
            }
            dto.setAverageStoreRating(storeService.calculateAverageFromList(allOwnerRatings));
        }

        return dto;
    }

    private boolean matchesText(String value, String query) {
        if (query == null || query.trim().isEmpty()) {
            return true;
        }
        if (value == null) {
            return false;
        }
        return value.toLowerCase().contains(query.trim().toLowerCase());
    }
}
