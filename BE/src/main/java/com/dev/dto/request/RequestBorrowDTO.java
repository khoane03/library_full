package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.List;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class RequestBorrowDTO {
    @NotNull(message = MessageConstant.DUE_DATE_NOT_BLANK)
    @Future(message = MessageConstant.DUE_DATE_FUTURE)
    LocalDate returnDate;
    
    @NotEmpty(message = MessageConstant.BOOKS_NOT_EMPTY)
    List<String> bookIds;

    String reason;

}
