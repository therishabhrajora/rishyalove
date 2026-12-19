package com.rishabh.lovediary.auth;

public class LoginResponse {

    private Long userId;
    private String username;
    private String email;
    private String tokenType;
    private String accessToken;
    private long expiresIn;

    public LoginResponse(
            Long userId,
            String username,
            String email,
            String accessToken,
            long expiresIn
    ) {
        this.userId = userId;
        this.username = username;
        this.email = email;
        this.tokenType = "Bearer";
        this.accessToken = accessToken;
        this.expiresIn = expiresIn;
    }

    public Long getUserId() {
        return userId;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getTokenType() {
        return tokenType;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public long getExpiresIn() {
        return expiresIn;
    }
}