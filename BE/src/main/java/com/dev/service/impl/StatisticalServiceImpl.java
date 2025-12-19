package com.dev.service.impl;

import com.dev.dto.response.BookCategoryCountResponse;
import com.dev.dto.response.BorrowStatsResponse;
import com.dev.dto.response.StatisticalResponseDTO;
import com.dev.repository.AccountRepository;
import com.dev.repository.BookRepository;
import com.dev.repository.BorrowRepository;
import com.dev.repository.RequestBorrowRepository;
import com.dev.service.StatisticalService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class StatisticalServiceImpl implements StatisticalService {

    BookRepository bookRepository;
    AccountRepository accountRepository;
    BorrowRepository borrowRepository;
    RequestBorrowRepository requestBorrowRepository;

    @Override
    public StatisticalResponseDTO getStatisticalResponseDTO() {
        long totalBooks = bookRepository.count();
        long totalAccounts = accountRepository.count();
        long totalBorrows = borrowRepository.count();
        long totalRequestBorrows = requestBorrowRepository.count();
        List<BookCategoryCountResponse> bookCategoryCountResponseList = bookRepository.countBooksByCategory();
        List<BorrowStatsResponse>  borrowStatResponseList = borrowRepository.countBorrowByMonth();
        return StatisticalResponseDTO.builder()
                .totalBooks(totalBooks)
                .totalAccounts(totalAccounts)
                .totalBorrowedBooks(totalBorrows)
                .totalRequestBorrowBooks(totalRequestBorrows)
                .bookCategoryCountResponseList(bookCategoryCountResponseList)
                .borrowStatResponseList(borrowStatResponseList)
                .build();
    }
}
