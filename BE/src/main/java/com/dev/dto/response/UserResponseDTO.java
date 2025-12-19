package com.dev.dto.response;

import java.time.LocalDate;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserResponseDTO {
	String id;
	String code;
	String email;
	String fullName;
	String phone;
	String address;
	LocalDate dob;
	String gender;
	AccountResponseDTO account;
	LocalDate createdAt;
	LocalDate updatedAt;
}
