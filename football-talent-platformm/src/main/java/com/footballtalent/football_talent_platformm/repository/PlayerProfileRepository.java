package com.footballtalent.football_talent_platformm.repository;

import com.footballtalent.football_talent_platformm.entity.PlayerProfile;
import com.footballtalent.football_talent_platformm.enums.Position;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PlayerProfileRepository extends JpaRepository<PlayerProfile, Long> {

    Optional<PlayerProfile> findByPublicToken(UUID publicToken);

    // :nationality must be pre-lowercased in the service layer.
    // Applying LOWER() to a query parameter causes Hibernate 6 + PostgreSQL JDBC
    // to infer the parameter type as bytea, which has no LOWER() function.
    @Query("""
        SELECT p FROM PlayerProfile p
        WHERE (:position IS NULL OR p.position = :position)
        AND (:nationality IS NULL OR LOWER(p.nationality) = :nationality)
        AND (:isAvailable IS NULL OR p.isAvailable = :isAvailable)
        AND (:minDob IS NULL OR p.dateOfBirth >= :minDob)
        AND (:maxDob IS NULL OR p.dateOfBirth <= :maxDob)
        """)
    Page<PlayerProfile> findWithFilters(
            @Param("position") Position position,
            @Param("nationality") String nationality,
            @Param("isAvailable") Boolean isAvailable,
            @Param("minDob") LocalDate minDob,
            @Param("maxDob") LocalDate maxDob,
            Pageable pageable
    );
}
