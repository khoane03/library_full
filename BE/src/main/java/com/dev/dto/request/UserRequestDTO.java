package com.dev.dto.request;

import java.time.LocalDate;

import com.dev.common.constant.MessageConstant;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserRequestDTO {

	@NotBlank(message = MessageConstant.EMAIL_NOT_BLANK)
	@Email(message = MessageConstant.EMAIL_INVALID)
	String email;

	@NotBlank(message = MessageConstant.NAME_NOT_BLANK)
	String fullName;

	@NotBlank(message = MessageConstant.PHONE_NOT_BLANK)
	@Pattern(regexp = "^(0|\\+84)[0-9]{9}$", message = MessageConstant.PHONE_INVALID)
	String phone;

	@NotBlank(message = MessageConstant.ADDRESS_NOT_BLANK)
	String address;

	@Past(message = MessageConstant.DOB_INVALID)
	LocalDate dob;

	@NotBlank(message = MessageConstant.GENDER_NOT_BLANK)
	@Pattern(regexp = "^(?i)(male|female|other|nam|nữ|khác)$", message = MessageConstant.GENDER_INVALID)
	String gender;

}
