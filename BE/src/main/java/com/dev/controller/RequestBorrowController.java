package com.dev.controller;

import java.util.Collection;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dev.common.ApiResponse;
import com.dev.common.constant.AppConstant;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.RequestBorrowDTO;
import com.dev.dto.request.UpdateRequestBorrowDTO;
import com.dev.dto.response.RequestBorrowResponseDTO;
import com.dev.service.RequestBorrowService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/request-borrow")
public class RequestBorrowController {
	
	RequestBorrowService requestBorrowService;
	
	@PostMapping()
	public ApiResponse<RequestBorrowResponseDTO> addRequest(@Valid @RequestBody RequestBorrowDTO dto){
		return ApiResponse.success(requestBorrowService.create(dto));
	}
	
	@GetMapping()
	public ApiResponse<Collection<RequestBorrowResponseDTO>> getAll(@ModelAttribute PageRequestDTO dto){
		return ApiResponse.page(requestBorrowService.getAll(dto));
	}
	
	@GetMapping("{id}")
	public ApiResponse<Collection<RequestBorrowResponseDTO>> getByUserId(@PathVariable("id") String id, @ModelAttribute PageRequestDTO dto){
		return ApiResponse.page(requestBorrowService.getByUserId(id, dto));
	}
	
	@PutMapping()
	public ApiResponse<String> updateStatus(@Valid @RequestBody UpdateRequestBorrowDTO dto){
		requestBorrowService.updateStatusByAdmin(dto);
		return ApiResponse.success(AppConstant.SUCCESS);
	}
	
}
