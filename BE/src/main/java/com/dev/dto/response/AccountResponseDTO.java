package com.dev.dto.response;

import java.time.LocalDate;
import java.util.Set;

import com.dev.common.enums.UserStatusEnums;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AccountResponseDTO {

	String id;

	String username;

	Set<RoleResponseDTO> roles;

	UserStatusEnums status;

	LocalDate createdAt;

	LocalDate updatedAt;
}
