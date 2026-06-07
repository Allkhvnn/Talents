package com.footballtalent.football_talent_platformm.dto.request;

import com.footballtalent.football_talent_platformm.enums.Position;
import com.footballtalent.football_talent_platformm.enums.PreferredFoot;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PlayerProfileRequest {

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    private LocalDate dateOfBirth;

    private String nationality;

    private Position position;

    private PreferredFoot preferredFoot;

    @Min(value = 140, message = "Height must be at least 140 cm")
    @Max(value = 220, message = "Height must be at most 220 cm")
    private Integer height;

    @Min(value = 40, message = "Weight must be at least 40 kg")
    @Max(value = 150, message = "Weight must be at most 150 kg")
    private Integer weight;

    private String currentClub;

    @Size(max = 1000, message = "Bio must not exceed 1000 characters")
    private String bio;

    private String videoUrl;

    private String photoUrl;

    private Boolean isAvailable;
}
