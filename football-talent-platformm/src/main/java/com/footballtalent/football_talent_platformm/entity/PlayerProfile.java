package com.footballtalent.football_talent_platformm.entity;

import com.footballtalent.football_talent_platformm.enums.Position;
import com.footballtalent.football_talent_platformm.enums.PreferredFoot;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "player_profiles")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlayerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Unique public token — shared with the player so they can view their own profile
    @Builder.Default
    @Column(name = "public_token", unique = true, nullable = false, updatable = false, columnDefinition = "uuid")
    private UUID publicToken = UUID.randomUUID();

    // Scout or club who created this profile (nullable — not enforced for flexibility)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(length = 100)
    private String nationality;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Position position;

    @Enumerated(EnumType.STRING)
    @Column(name = "preferred_foot", length = 10)
    private PreferredFoot preferredFoot;

    private Integer height;

    private Integer weight;

    @Column(name = "current_club")
    private String currentClub;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @Column(name = "video_url", length = 500)
    private String videoUrl;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Builder.Default
    @Column(name = "is_available")
    private Boolean isAvailable = true;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
