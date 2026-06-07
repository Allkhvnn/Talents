package com.footballtalent.football_talent_platformm.service.impl;

import com.footballtalent.football_talent_platformm.dto.request.PlayerProfileRequest;
import com.footballtalent.football_talent_platformm.dto.response.PlayerProfileResponse;
import com.footballtalent.football_talent_platformm.entity.PlayerProfile;
import com.footballtalent.football_talent_platformm.entity.User;
import com.footballtalent.football_talent_platformm.enums.Position;
import com.footballtalent.football_talent_platformm.exception.ResourceNotFoundException;
import com.footballtalent.football_talent_platformm.mapper.PlayerMapper;
import com.footballtalent.football_talent_platformm.repository.PlayerProfileRepository;
import com.footballtalent.football_talent_platformm.repository.UserRepository;
import com.footballtalent.football_talent_platformm.service.PlayerService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PlayerServiceImpl implements PlayerService {

    private final PlayerProfileRepository playerProfileRepository;
    private final UserRepository userRepository;
    private final PlayerMapper playerMapper;

    @Override
    public Page<PlayerProfileResponse> getPlayers(
            Position position, String nationality,
            Integer minAge, Integer maxAge,
            Boolean isAvailable, Pageable pageable) {

        LocalDate maxDob = minAge != null ? LocalDate.now().minusYears(minAge) : null;
        LocalDate minDob = maxAge != null ? LocalDate.now().minusYears(maxAge) : null;
        String nationalityLower = nationality != null ? nationality.toLowerCase() : null;

        return playerProfileRepository
                .findWithFilters(position, nationalityLower, isAvailable, minDob, maxDob, pageable)
                .map(playerMapper::toResponse);
    }

    @Override
    public PlayerProfileResponse getPlayerById(Long id) {
        return playerMapper.toResponse(findById(id));
    }

    @Override
    public PlayerProfileResponse getByPublicToken(UUID publicToken) {
        PlayerProfile profile = playerProfileRepository.findByPublicToken(publicToken)
                .orElseThrow(() -> new ResourceNotFoundException("Player profile not found"));
        return playerMapper.toResponse(profile);
    }

    @Override
    @Transactional
    public PlayerProfileResponse createProfile(PlayerProfileRequest request, String creatorEmail) {
        PlayerProfile profile = playerMapper.toEntity(request);

        userRepository.findByEmail(creatorEmail).ifPresent(profile::setCreatedBy);

        return playerMapper.toResponse(playerProfileRepository.save(profile));
    }

    @Override
    @Transactional
    public PlayerProfileResponse updateProfile(Long id, PlayerProfileRequest request) {
        PlayerProfile profile = findById(id);
        playerMapper.updateFromRequest(request, profile);
        return playerMapper.toResponse(playerProfileRepository.save(profile));
    }

    private PlayerProfile findById(Long id) {
        return playerProfileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Player not found with id: " + id));
    }
}
