package com.footballtalent.football_talent_platformm.mapper;

import com.footballtalent.football_talent_platformm.dto.request.PlayerProfileRequest;
import com.footballtalent.football_talent_platformm.dto.response.PlayerProfileResponse;
import com.footballtalent.football_talent_platformm.entity.PlayerProfile;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring")
public interface PlayerMapper {

    @Mapping(target = "publicToken", expression = "java(playerProfile.getPublicToken() != null ? playerProfile.getPublicToken().toString() : null)")
    PlayerProfileResponse toResponse(PlayerProfile playerProfile);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "publicToken", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    PlayerProfile toEntity(PlayerProfileRequest request);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "publicToken", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateFromRequest(PlayerProfileRequest request, @MappingTarget PlayerProfile playerProfile);
}
