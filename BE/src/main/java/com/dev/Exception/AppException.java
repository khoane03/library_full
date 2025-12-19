package com.dev.Exception;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;

@Setter
@Getter
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AppException extends RuntimeException{

    final int code;
    final HttpStatus statusCode;
    final String message;
	
	public AppException(ErrorMessage errorMessage) {
        super(errorMessage.getMessage());
        this.code = errorMessage.getCode();
        this.message = errorMessage.getMessage();
        this.statusCode = errorMessage.getStatusCode();
    }

    public AppException(HttpStatus statusCode, String message) {
        super(message);
        this.code = statusCode.value();
        this.statusCode = statusCode;
        this.message = message;
    }
}
