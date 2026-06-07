package com.footballtalent.football_talent_platformm.controller;

import com.footballtalent.football_talent_platformm.dto.request.PlayerProfileRequest;
import com.footballtalent.football_talent_platformm.dto.response.PlayerProfileResponse;
import com.footballtalent.football_talent_platformm.enums.Position;
import com.footballtalent.football_talent_platformm.service.PlayerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/players")
@RequiredArgsConstructor
public class PlayerController {

    private final PlayerService playerService;

    // ── Public endpoints ──────────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<Page<PlayerProfileResponse>> getPlayers(
            @RequestParam(required = false) Position position,
            @RequestParam(required = false) String nationality,
            @RequestParam(required = false) Integer minAge,
            @RequestParam(required = false) Integer maxAge,
            @RequestParam(required = false) Boolean isAvailable,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(
                playerService.getPlayers(position, nationality, minAge, maxAge, isAvailable, pageable));
    }

    // Public token endpoint — must be declared before /{id} to avoid path conflict
    @GetMapping("/view/{publicToken}")
    public ResponseEntity<PlayerProfileResponse> getByPublicToken(@PathVariable UUID publicToken) {
        return ResponseEntity.ok(playerService.getByPublicToken(publicToken));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlayerProfileResponse> getPlayerById(@PathVariable Long id) {
        return ResponseEntity.ok(playerService.getPlayerById(id));
    }

    // ── Scout / Club endpoints ────────────────────────────────────────────────

    @PostMapping
    @PreAuthorize("hasAnyRole('SCOUT', 'CLUB', 'ADMIN')")
    public ResponseEntity<PlayerProfileResponse> createProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody PlayerProfileRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(playerService.createProfile(request, userDetails.getUsername()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('SCOUT', 'CLUB', 'ADMIN')")
    public ResponseEntity<PlayerProfileResponse> updateProfile(
            @PathVariable Long id,
            @Valid @RequestBody PlayerProfileRequest request) {
        return ResponseEntity.ok(playerService.updateProfile(id, request));
    }
}
