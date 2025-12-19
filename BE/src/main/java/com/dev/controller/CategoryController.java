package com.dev.controller;

import java.util.Collection;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dev.common.ApiResponse;
import com.dev.dto.request.CategoryRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.CategoryResponseDTO;
import com.dev.service.CategoryService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/category")
public class CategoryController {

	CategoryService categoryService;

	@PostMapping("")
	public ApiResponse<CategoryResponseDTO> create(@RequestBody @Valid CategoryRequestDTO dto) {
		return ApiResponse.success(categoryService.createCategory(dto));
	}

	@GetMapping
	public ApiResponse<Collection<CategoryResponseDTO>> getAll(@ModelAttribute PageRequestDTO dto) {
		return ApiResponse.page(categoryService.getAllCategory(dto));
	}
}
