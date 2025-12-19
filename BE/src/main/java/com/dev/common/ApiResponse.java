package com.dev.common;

import java.time.LocalDateTime;
import java.util.Collection;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;

import com.dev.Exception.ErrorMessage;
import com.dev.common.constant.AppConstant;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@FieldDefaults(level = AccessLevel.PRIVATE)
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {

	@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = AppConstant.DATE_FORMAT)
	final LocalDateTime timestamp = LocalDateTime.now();
	int code;
	String message;
	T data;
	Integer pageIndex;
    Integer pageSize;
    Integer totalPages;
    Integer totalElements;

	public static <T> ApiResponse<T> success(T data) {
		return ApiResponse.<T>builder().code(HttpStatus.OK.value()).message(AppConstant.SUCCESS).data(data).build();
	}

	public static <T> ApiResponse<Collection<T>> page(Page<T> page) {
        return ApiResponse.<Collection<T>>builder()
                .code(HttpStatus.OK.value())
                .message(AppConstant.SUCCESS)
                .data(page.getContent())
                .pageSize(page.getSize())
                .pageIndex(page.getNumber() + 1)
                .totalPages(page.getTotalPages())
                .totalElements((int) page.getTotalElements())
                .build();
    }


	public static <T> ApiResponse<T> error(ErrorMessage errorMessage) {
		return ApiResponse.<T>builder().code(errorMessage.getCode()).message(errorMessage.getMessage()).build();
	}

	public static <T> ApiResponse<T> error(String message, Integer code) {
		return ApiResponse.<T>builder().code(code).message(message).build();
	}
}
