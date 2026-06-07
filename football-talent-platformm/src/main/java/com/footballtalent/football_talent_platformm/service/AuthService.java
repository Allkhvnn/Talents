package com.footballtalent.football_talent_platformm.service;

import com.footballtalent.football_talent_platformm.dto.request.LoginRequest;
import com.footballtalent.football_talent_platformm.dto.request.RefreshTokenRequest;
import com.footballtalent.football_talent_platformm.dto.request.RegisterRequest;
import com.footballtalent.football_talent_platformm.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refresh(RefreshTokenRequest request);
}
