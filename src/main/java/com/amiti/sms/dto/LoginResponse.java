package com.amiti.sms.dto;

import lombok.Data;

@Data
public class LoginResponse {
    private String token;
    private String role;
    private String username;
}
