package com.dev.service.impl;

import com.dev.common.utils.PageableUtil;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.mapper.CategoryMapper;
import com.dev.dto.request.CategoryRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.CategoryResponseDTO;
import com.dev.entity.Category;
import com.dev.repository.CategoryRepository;
import com.dev.service.CategoryService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

	CategoryRepository categoryRepository;
	CategoryMapper categoryMapper;

	@Override
	@PreAuthorize("hasRole('ADMIN')")
	public CategoryResponseDTO createCategory(CategoryRequestDTO dto) {
		if (categoryRepository.existsByName(dto.getName())) {
			throw new AppException(ErrorMessage.CATEGORY_ALREADY_EXISTED);
		}
		Category category = categoryRepository.save(categoryMapper.toEntity(dto));
		return categoryMapper.toDto(category);
	}

	@Override
	@PreAuthorize("hasRole('ADMIN')")
	public Page<CategoryResponseDTO> getAllCategory(PageRequestDTO dto) {
		Pageable pageable = PageableUtil.defaultPageable(dto, "updatedAt", "DESC");
		return categoryRepository.findAll(pageable).map(categoryMapper::toDto);
	}

	@Override
	@PreAuthorize("hasRole('ADMIN')")
	public CategoryResponseDTO updateCategory(String id) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	@PreAuthorize("hasRole('ADMIN')")
	public void deleteCategory(String id) {
		// TODO Auto-generated method stub
		
	}

}
