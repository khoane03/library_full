package com.dev.service.impl;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.enums.BorrowStatusEnum;
import com.dev.common.mapper.BorrowMapper;
import com.dev.common.utils.PageableUtil;
import com.dev.common.validator.EnumValidate;
import com.dev.dto.request.BookStatusUpdate;
import com.dev.dto.request.BorrowRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UpdateBookStatusRequestDTO;
import com.dev.dto.response.BookDetailResponseDTO;
import com.dev.dto.response.BorrowResponseDTO;
import com.dev.entity.Books;
import com.dev.entity.Borrow;
import com.dev.entity.BorrowDetail;
import com.dev.entity.User;
import com.dev.repository.BookRepository;
import com.dev.repository.BorrowDetailRepository;
import com.dev.repository.BorrowRepository;
import com.dev.repository.UserRepository;
import com.dev.service.AccountService;
import com.dev.service.BorrowService;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class BorrowServiceImpl implements BorrowService {

    BorrowRepository borrowRepository;
    BorrowMapper borrowMapper;
    AccountService accountService;
    BookRepository bookRepository;
    UserRepository userRepository;
    BorrowDetailRepository borrowDetailRepository;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public BorrowResponseDTO createBorrow(BorrowRequestDTO dto) {

        User borrower = getUserById(dto.getUserId());
        User librarian = getUserLogin();

        List<Books> borrowedBooks = processBorrowedBooks(dto.getBookIds());

        Borrow borrow = borrowRepository.save(Borrow.builder()
                .code(generateCode())
                .borrowDate(LocalDate.now())
                .dueDate(dto.getDueDate())
                .user(borrower)
                .librarian(librarian)
                .build());

        List<BorrowDetail> details = borrowedBooks.stream()
                .map(book -> BorrowDetail.builder()
                        .borrow(borrow)
                        .book(book)
                        .status(BorrowStatusEnum.BORROWED)
                        .build())
                .toList();

        borrowDetailRepository.saveAll(details);
        return toBorrowResponseDTO(borrow);
    }

    @Override
    @Transactional
    @PreAuthorize("hasRole('ADMIN')")
    public BorrowResponseDTO updateBorrow(String borrowId, UpdateBookStatusRequestDTO dto) {
        Borrow borrow = borrowRepository.findById(borrowId)
                .orElseThrow(() -> new AppException(HttpStatus.BAD_REQUEST, "Sách không tồn tại: " + borrowId));

        List<BorrowDetail> details = borrowDetailRepository.findAllByBorrowId(borrowId);
        Map<String, BorrowDetail> detailMap = details.stream()
                .collect(Collectors.toMap(d -> d.getBook().getId(), d -> d));

        List<BorrowDetail> toUpdate = new ArrayList<>();

        for (BookStatusUpdate update : dto.getBookStatus()) {
            BorrowDetail detail = detailMap.get(update.getBookId());

            if (detail == null) {
                throw new AppException(HttpStatus.BAD_REQUEST, "Sách không tồn tại trong thẻ mượn: " + update.getBookId());
            }

            // Skip returned books
            if (detail.getStatus() == BorrowStatusEnum.RETURNED) {
                continue;
            }

            //validate ennum
            BorrowStatusEnum borrowStatus = EnumValidate.isValidEnum(BorrowStatusEnum.class, update.getStatus(), ErrorMessage.INVALID_BORROW_STATUS);
            if (detail.getStatus() != borrowStatus) {
                detail.setStatus(borrowStatus);
                toUpdate.add(detail);
            }
        }

        if (!toUpdate.isEmpty()) {
            borrowDetailRepository.saveAll(toUpdate);
        }

        return toBorrowResponseDTO(borrow);
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Page<BorrowResponseDTO> getAllBorrows(PageRequestDTO page) {
        Pageable pageable = PageableUtil.defaultPageable(page, "updatedAt", "DESC");
        return borrowRepository.findAll(pageable)
                .map(this::toBorrowResponseDTO);
    }
    
    @Override
	public Page<BorrowResponseDTO> getByUserId(PageRequestDTO page, String id) {
		Pageable pageable = PageableUtil.defaultPageable(page, "updatedAt", "DESC");
		return borrowRepository.findAllByUserId(id, pageable)
				.map(this::toBorrowResponseDTO);
	}
   
    private List<Books> processBorrowedBooks(List<String> ids) {
        List<Books> books = bookRepository.findAllById(ids);

        // Check input != output
        if (books.size() != ids.size()) {
            List<String> foundIds = books.stream()
                    .map(Books::getId)
                    .toList();
            List<String> missingIds = ids.stream()
                    .filter(id -> !foundIds.contains(id))
                    .toList();

            throw new AppException(HttpStatus.BAD_REQUEST,
                    "Sách không tồn tại: " + String.join(", ", missingIds));
        }

        // Check available quantity > 0 and set available quantity - 1
        books.forEach(book -> {
            if (book.getQuantityAvailable() <= 0) {
                throw new AppException(HttpStatus.BAD_REQUEST,
                        "Sách '" + book.getName() + "' đã hết!");
            }
            book.setQuantityAvailable(book.getQuantityAvailable() - 1);
        });

        return bookRepository.saveAll(books);
    }

    private String generateCode() {
        String code;
        do {
            code = "BC" + UUID.randomUUID().toString()
                    .replace("-", "")
                    .substring(0, 6)
                    .toUpperCase();
        } while (borrowRepository.existsByCode(code));
        return code;
    }

    private BorrowResponseDTO toBorrowResponseDTO(Borrow borrow) {
        BorrowResponseDTO dto = borrowMapper.toDto(borrow);
        dto.setBorrower(borrow.getUser().getFullName());
        dto.setLender(borrow.getLibrarian().getFullName());

        List<BookDetailResponseDTO> bookInfos = borrowDetailRepository.findAllByBorrowId(borrow.getId())
                .stream()
                .map(detail -> BookDetailResponseDTO.builder()
                		.bookId(detail.getBook().getId())
                		.name(detail.getBook().getName())
                		.status(detail.getStatus().name())
                		.author(detail.getBook().getAuthor())
                		.category(detail.getBook().getCategory().getName())
                		.build())
                .toList();

        dto.setListBooks(bookInfos);
        return dto;
    }

    private User getUserById(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorMessage.USER_NOT_EXISTED));
    }

    private User getUserLogin() {
        String accountId = accountService.getAccountLogin().getId();
        return userRepository.findByAccountId(accountId)
                .orElseThrow(() -> new AppException(ErrorMessage.USER_NOT_EXISTED));
    }

	
}
