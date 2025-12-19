package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;

import jakarta.validation.constraints.NotBlank;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class LoginRequestDTO {

	@NotBlank(message = MessageConstant.USERNAME_NOT_BLANK)
	String username;

	@NotBlank(message = MessageConstant.PASSWORD_NOT_BLANK)
	String password;
}
