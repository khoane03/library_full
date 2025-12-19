package com.dev.controller;

import com.dev.common.ApiResponse;
import com.dev.dto.request.BorrowRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UpdateBookStatusRequestDTO;
import com.dev.dto.response.BorrowResponseDTO;
import com.dev.service.BorrowService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/borrow")
public class BorrowController {

	BorrowService borrowService;

	@PostMapping()
	public ApiResponse<BorrowResponseDTO> createBorrow(@RequestBody @Valid BorrowRequestDTO borrowRequestDTO) {
		return ApiResponse.success(borrowService.createBorrow(borrowRequestDTO));
	}

	@GetMapping()
	public ApiResponse<Collection<BorrowResponseDTO>> getAllBorrow(@ModelAttribute PageRequestDTO page) {
		return ApiResponse.page(borrowService.getAllBorrows(page));
	}

	@GetMapping("{id}")
	public ApiResponse<Collection<BorrowResponseDTO>> getById(@ModelAttribute PageRequestDTO page,
			@PathVariable("id") String id) {
		return ApiResponse.page(borrowService.getByUserId(page, id));
	}

	@PutMapping("{borrowId}")
	public ApiResponse<BorrowResponseDTO> updateBorrow(@PathVariable("borrowId") String borrowId,
			@RequestBody @Valid UpdateBookStatusRequestDTO dto) {
		return ApiResponse.success(borrowService.updateBorrow(borrowId, dto));
	}

}
