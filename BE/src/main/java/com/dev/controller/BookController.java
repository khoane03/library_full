package com.dev.controller;

import com.dev.common.ApiResponse;
import com.dev.dto.request.BookRequestDTO;
import com.dev.dto.request.BookUpdateDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.BookResponseDTO;
import com.dev.service.BookService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/book")
public class BookController {
    BookService bookService;

    @PostMapping()
    public ApiResponse<BookResponseDTO> createBook(@RequestBody @Valid BookRequestDTO bookRequestDTO) {
        return ApiResponse.success(bookService.createBook(bookRequestDTO));
    }

    @GetMapping()
    public ApiResponse<Collection<BookResponseDTO>> getAllBook(@ModelAttribute PageRequestDTO dto){
        return ApiResponse.page(bookService.getAllBooks(dto));
    }

    @PutMapping("{id}")
    public ApiResponse<BookResponseDTO> updateBook(@PathVariable("id") String id, @RequestBody @Valid BookUpdateDTO bookUpdateDTO) {
        return ApiResponse.success(bookService.updateBook(id, bookUpdateDTO));
    }
}
