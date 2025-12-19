package com.dev.dto.response;

import com.dev.common.enums.RequestBorrowEnum;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.List;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
@JsonInclude(JsonInclude.Include.NON_NULL)
public class RequestBorrowResponseDTO {
    String id;
    String code;
    RequestBorrowEnum status;
    String reason;
    LocalDate requestDate;
    LocalDate returnDate;
    LocalDate approvedDate;
    String rejectReason;
    UserInfo borrower;
    UserInfo approver;
    List<BookDetailResponseDTO> listBooks;

}
