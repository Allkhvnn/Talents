package com.footballtalent.football_talent_platformm.repository;

import com.footballtalent.football_talent_platformm.entity.ClubProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClubProfileRepository extends JpaRepository<ClubProfile, Long> {
    Optional<ClubProfile> findByUserId(Long userId);
}
