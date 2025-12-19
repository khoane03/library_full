package com.dev.service;

import org.springframework.data.domain.Page;

import com.dev.dto.request.CategoryRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.CategoryResponseDTO;

public interface CategoryService {

	CategoryResponseDTO createCategory(CategoryRequestDTO dto);
	
	Page<CategoryResponseDTO> getAllCategory(PageRequestDTO dto);
	
	CategoryResponseDTO updateCategory(String id);
	
	void deleteCategory(String id);
}
