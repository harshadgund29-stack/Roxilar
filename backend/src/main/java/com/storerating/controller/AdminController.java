package com.storerating.controller;

import com.storerating.dto.CreateStoreRequest;
import com.storerating.dto.CreateUserRequest;
import com.storerating.dto.DashboardStatsDto;
import com.storerating.dto.StoreResponseDto;
import com.storerating.dto.UserResponseDto;
import com.storerating.service.AdminService;
import com.storerating.service.StoreService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private StoreService storeService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @PostMapping("/users")
    public ResponseEntity<UserResponseDto> addUser(@Valid @RequestBody CreateUserRequest request) {
        UserResponseDto created = adminService.addUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserResponseDto>> getUsers(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String address,
            @RequestParam(required = false) String role) {
        return ResponseEntity.ok(adminService.getUsers(name, email, address, role));
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<UserResponseDto> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.getUserById(id));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "User deleted successfully.");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/stores")
    public ResponseEntity<StoreResponseDto> addStore(@Valid @RequestBody CreateStoreRequest request) {
        StoreResponseDto created = adminService.addStore(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/stores")
    public ResponseEntity<List<StoreResponseDto>> getStores(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String address) {
        return ResponseEntity.ok(storeService.getAllStores(name, address, email, null));
    }

    @DeleteMapping("/stores/{id}")
    public ResponseEntity<Map<String, String>> deleteStore(@PathVariable Long id) {
        adminService.deleteStore(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Store deleted successfully.");
        return ResponseEntity.ok(response);
    }
}
