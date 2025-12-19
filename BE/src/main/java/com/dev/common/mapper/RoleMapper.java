package com.dev.common.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import com.dev.dto.response.RoleResponseDTO;
import com.dev.entity.Role;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface RoleMapper extends BaseMapper<Role, RoleResponseDTO, RoleResponseDTO>{

}
