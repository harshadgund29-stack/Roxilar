package com.storerating.controller;

import com.storerating.dto.OwnerDashboardDto;
import com.storerating.service.OwnerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/owner")
public class OwnerController {

    @Autowired
    private OwnerService ownerService;

    @GetMapping("/dashboard")
    public ResponseEntity<OwnerDashboardDto> getOwnerDashboard(Authentication authentication) {
        return ResponseEntity.ok(ownerService.getOwnerDashboard(authentication.getName()));
    }
}
