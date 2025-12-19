package com.dev.dto.response;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.List;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BorrowResponseDTO {
    String id;
    String code;
    LocalDate borrowDate;
    LocalDate dueDate;
    String borrower;
    String lender;
    List<BookDetailResponseDTO> listBooks;
}
