package com.dev.common.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import com.dev.dto.request.UserRequestDTO;
import com.dev.dto.response.UserResponseDTO;
import com.dev.entity.User;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = {AccountMapper.class} )
public interface UserMapper extends BaseMapper<User, UserRequestDTO, UserResponseDTO> {

}
