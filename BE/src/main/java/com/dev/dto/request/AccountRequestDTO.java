package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AccountRequestDTO {

	@NotBlank(message = MessageConstant.USERNAME_NOT_BLANK)
	@Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d]{6,}$",
			message = MessageConstant.USERNAME_PATTERN)
	String username;

	@NotBlank(message = MessageConstant.PASSWORD_NOT_BLANK)
	@Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$",
			message = MessageConstant.PASSWORD_PATTERN)
	String password;
}
