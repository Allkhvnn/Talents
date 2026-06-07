package com.footballtalent.football_talent_platformm.service;

import com.footballtalent.football_talent_platformm.dto.request.PlayerProfileRequest;
import com.footballtalent.football_talent_platformm.dto.response.PlayerProfileResponse;
import com.footballtalent.football_talent_platformm.enums.Position;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface PlayerService {

    Page<PlayerProfileResponse> getPlayers(Position position, String nationality,
                                           Integer minAge, Integer maxAge,
                                           Boolean isAvailable, Pageable pageable);

    PlayerProfileResponse getPlayerById(Long id);

    PlayerProfileResponse getByPublicToken(UUID publicToken);

    PlayerProfileResponse createProfile(PlayerProfileRequest request, String creatorEmail);

    PlayerProfileResponse updateProfile(Long id, PlayerProfileRequest request);
}
