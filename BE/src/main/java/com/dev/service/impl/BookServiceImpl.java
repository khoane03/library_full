package com.dev.service.impl;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.mapper.BookMapper;
import com.dev.common.utils.PageableUtil;
import com.dev.dto.request.BookRequestDTO;
import com.dev.dto.request.BookUpdateDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.BookResponseDTO;
import com.dev.entity.Books;
import com.dev.entity.Category;
import com.dev.repository.BookRepository;
import com.dev.repository.CategoryRepository;
import com.dev.service.BookService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class BookServiceImpl implements BookService {

    BookRepository bookRepository;
    BookMapper bookMapper;
    CategoryRepository categoryRepository;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public BookResponseDTO createBook(BookRequestDTO bookRequestDTO) {
        Category category = getCategory(bookRequestDTO.getCategoryId());

        validateBookCreation(bookRequestDTO);

        Books book = bookMapper.toEntity(bookRequestDTO);
        book.setCategory(category);
        return bookMapper.toDto(bookRepository.save(book));
    }

    @Override
    public Page<BookResponseDTO> getAllBooks(PageRequestDTO pageRequest) {
        Pageable pageable = PageableUtil.defaultPageable(pageRequest, "updatedAt", "DESC");
        return bookRepository.findAll(pageable)
                .map(bookMapper::toDto);

    }

    @Override
    public BookResponseDTO updateBook(String id, BookUpdateDTO dto) {
        Books books = bookRepository.findById(id).orElseThrow(
                () -> new AppException(ErrorMessage.BOOK_ALREADY_EXISTED)
        );
        bookMapper.toUpdate(books, dto);
        return bookMapper.toDto(bookRepository.save(books));
    }

    private void validateBookCreation(BookRequestDTO dto) {
        if (bookRepository.existsByCode(dto.getCode())) {
            throw new AppException(ErrorMessage.CODE_ALREADY_EXISTED);
        }

        if (bookRepository.existsByNameAndAuthor(dto.getName(), dto.getAuthor())) {
            throw new AppException(ErrorMessage.BOOK_ALREADY_EXISTED);
        }
    }

    private Category getCategory(String id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorMessage.CATEGORY_NOT_EXISTED));
    }


}
