package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BorrowRequestDTO {

    @NotNull(message = MessageConstant.DUE_DATE_NOT_BLANK)
    @Future(message = MessageConstant.DUE_DATE_FUTURE)
    LocalDate dueDate;

    @NotBlank(message = MessageConstant.NAME_NOT_BLANK)
    String userId;

    @NotEmpty(message = MessageConstant.BOOKS_NOT_EMPTY)
    List<String> bookIds;

}
