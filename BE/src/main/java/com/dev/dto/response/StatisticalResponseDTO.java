package com.dev.dto.response;

import lombok.AccessLevel;
import lombok.Builder;
import lombok.Data;
import lombok.experimental.FieldDefaults;

import java.util.List;

@Data
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class StatisticalResponseDTO {
    long totalBooks;
    long totalAccounts;
    long totalBorrowedBooks;
    long totalRequestBorrowBooks;
    List<BookCategoryCountResponse> bookCategoryCountResponseList;
    List<BorrowStatsResponse> borrowStatResponseList;
}
