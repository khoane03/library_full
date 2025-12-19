package com.dev.Exception;

import org.springframework.http.HttpStatus;

import lombok.Getter;

@Getter
public enum ErrorMessage {
	UNAUTHORIZED(HttpStatus.UNAUTHORIZED.value(), "Lỗi đăng nhập!", HttpStatus.UNAUTHORIZED),
	BAD_REQUEST(HttpStatus.BAD_REQUEST.value(), "BAD_REQUEST", HttpStatus.BAD_REQUEST),
	FORBIDDEN(HttpStatus.FORBIDDEN.value(), "Bạn không có quyền truy cập!", HttpStatus.FORBIDDEN),
	USER_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Tài khoản đã được đăng ký!", HttpStatus.BAD_REQUEST),
	ACCOUNT_NOT_EXISTED(HttpStatus.BAD_REQUEST.value(), "Tài khoản không tồn tại!", HttpStatus.BAD_REQUEST),
	ROLE_INVALID(HttpStatus.BAD_REQUEST.value(), "Role không hợp lệ!", HttpStatus.BAD_REQUEST),
	ROLE_NOT_EXISTED(HttpStatus.BAD_REQUEST.value(), "Role không tồn tại!", HttpStatus.BAD_REQUEST),
	INCORRECT_USERNAME(HttpStatus.BAD_REQUEST.value(), "Sai tài khoản!", HttpStatus.BAD_REQUEST),
	INCORRECT_PASSWORD(HttpStatus.BAD_REQUEST.value(), "Sai mật khẩu!", HttpStatus.BAD_REQUEST),
	ID_NOT_NULL(HttpStatus.BAD_REQUEST.value(), "ID không được trống!", HttpStatus.BAD_REQUEST),
	ACC_INACTIVE(HttpStatus.BAD_REQUEST.value(), "Tài khoản bị khoá!", HttpStatus.BAD_REQUEST),
	USER_NOT_EXISTED(HttpStatus.BAD_REQUEST.value(), "Người dùng không tồn tại", HttpStatus.BAD_REQUEST),
	REQUEST_NOT_EXISTED(HttpStatus.BAD_REQUEST.value(), "Yêu cầu mượn sach của người dùng không tồn tại",
			HttpStatus.BAD_REQUEST),
	CATEGORY_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Danh mục đã tồn tại", HttpStatus.BAD_REQUEST),
	CATEGORY_NOT_EXISTED(HttpStatus.BAD_REQUEST.value(), "Danh mục không tồn tại", HttpStatus.BAD_REQUEST),
	CODE_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Mã sách đã tồn tại", HttpStatus.BAD_REQUEST),
	EMAIL_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Email đã tồn tại", HttpStatus.BAD_REQUEST),
	PHONE_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Số điện thoại đã tồn tại", HttpStatus.BAD_REQUEST),
	BOOK_ALREADY_EXISTED(HttpStatus.BAD_REQUEST.value(), "Sách đã tồn tại", HttpStatus.BAD_REQUEST),
	INVALID_BORROW_STATUS(HttpStatus.BAD_REQUEST.value(),
			"Trạng thái phải là  BORROWED hoặc RETURNED hoặc OVERDUE hoặc LOST hoặc CANCELLED", HttpStatus.BAD_REQUEST),
	INVALID_REQ_BORROW_STATUS(HttpStatus.BAD_REQUEST.value(), "Trạng thái phải là  APPROVED hoặc REJECTED",
			HttpStatus.BAD_REQUEST),
	GENERATE_TOKEN_FAILED(HttpStatus.BAD_REQUEST.value(), "Tạo token thất bại!", HttpStatus.BAD_REQUEST),
	VALIDATE_TOKEN_FAIL(HttpStatus.BAD_REQUEST.value(), "Xác thực token thất bại!", HttpStatus.BAD_REQUEST),
	INVALID_TOKEN(HttpStatus.UNAUTHORIZED.value(), "Token không hợp lệ", HttpStatus.UNAUTHORIZED),
	EXPIRED_TOKEN(HttpStatus.UNAUTHORIZED.value(), "Token đã hết hạn!", HttpStatus.UNAUTHORIZED),
	REVOKED_TOKEN(HttpStatus.UNAUTHORIZED.value(), "Token đã bị thu hồi!", HttpStatus.UNAUTHORIZED),;

	private final Integer code;
	private final String message;
	private final HttpStatus statusCode;

	ErrorMessage(Integer code, String message, HttpStatus statusCode) {
		this.code = code;
		this.message = message;
		this.statusCode = statusCode;
	}
}
