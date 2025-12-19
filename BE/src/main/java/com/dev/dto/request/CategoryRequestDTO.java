package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;

import jakarta.validation.constraints.NotBlank;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class CategoryRequestDTO {
	
	@NotBlank(message = MessageConstant.CATEGORY_NOT_BLANK)
	String name;
	
	String description;
	
	
}
