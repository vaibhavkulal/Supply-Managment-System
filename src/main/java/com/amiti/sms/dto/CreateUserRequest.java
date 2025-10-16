package com.amiti.sms.dto;

import lombok.Data;

@Data
public class CreateUserRequest {
    private String username;
    private String email;
    private String password;
    private String contact; // new
    private String role;
}
