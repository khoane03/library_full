package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;

import jakarta.validation.constraints.NotBlank;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UpdateRequestBorrowDTO {

	@NotBlank(message = MessageConstant.STATUS_NOT_BLANK)
	String status;
	
	
	@NotBlank(message = MessageConstant.REQ_ID_NOT_BLANK)
	String reqId;

    String rejectReason;
}
