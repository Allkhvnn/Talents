package com.footballtalent.football_talent_platformm.dto.response;

import com.footballtalent.football_talent_platformm.enums.Position;
import com.footballtalent.football_talent_platformm.enums.PreferredFoot;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class PlayerProfileResponse {
    private Long id;
    private String publicToken;
    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private String nationality;
    private Position position;
    private PreferredFoot preferredFoot;
    private Integer height;
    private Integer weight;
    private String currentClub;
    private String bio;
    private String videoUrl;
    private String photoUrl;
    private Boolean isAvailable;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
