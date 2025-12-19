package com.dev.Exception;

import java.util.Objects;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.dev.common.ApiResponse;

@RestControllerAdvice
public class GlobalExceptionHandle {
	@ExceptionHandler(value = AppException.class)
	public ResponseEntity<ApiResponse<String>> handleAppException(AppException e) {
		return ResponseEntity.status(e.getStatusCode()).body(ApiResponse.error(e.getMessage(), e.getCode()));
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiResponse<String>> handleMethodArgumentNotValidException(
			MethodArgumentNotValidException e) {
		return ResponseEntity.badRequest().body(ApiResponse
				.error(Objects.requireNonNull(e.getFieldError()).getDefaultMessage(), HttpStatus.BAD_REQUEST.value()));
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<ApiResponse<String>> handleDataIntegrityViolation(DataIntegrityViolationException ex) {
		String message = "Lỗi dữ liệu: " + ex.getRootCause().getMessage();

		return ResponseEntity.status(HttpStatus.BAD_REQUEST)
				.body(ApiResponse.error(message, HttpStatus.BAD_REQUEST.value()));
	}

}
