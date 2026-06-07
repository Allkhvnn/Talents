package com.footballtalent.football_talent_platformm.dto.response;

import com.footballtalent.football_talent_platformm.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    private String tokenType;
    private Long userId;
    private String email;
    private Role role;
}
