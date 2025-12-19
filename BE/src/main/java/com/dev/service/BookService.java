package com.dev.service;

import com.dev.dto.request.BookRequestDTO;
import com.dev.dto.request.BookUpdateDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.BookResponseDTO;
import org.springframework.data.domain.Page;

public interface BookService {
    BookResponseDTO createBook(BookRequestDTO bookRequestDTO);
    Page<BookResponseDTO> getAllBooks(PageRequestDTO pageRequest);
    BookResponseDTO updateBook(String id, BookUpdateDTO dto);
}
