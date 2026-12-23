package com.storerating.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateStoreRequest {

    @NotBlank(message = "Store name is required")
    @Size(min = 2, max = 120, message = "Store name must be between 2 and 120 characters")
    private String name;

    @NotBlank(message = "Store email is required")
    @Email(message = "Please enter a valid store email")
    private String email;

    @NotBlank(message = "Store address is required")
    @Size(max = 400, message = "Address cannot exceed 400 characters")
    private String address;

    // Optional: ID of the STORE_OWNER user who manages this store
    private Long ownerId;

    public CreateStoreRequest() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }
}
