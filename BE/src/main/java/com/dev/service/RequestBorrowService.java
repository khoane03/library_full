package com.dev.service;

import org.springframework.data.domain.Page;

import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.RequestBorrowDTO;
import com.dev.dto.request.UpdateRequestBorrowDTO;
import com.dev.dto.response.RequestBorrowResponseDTO;

public interface RequestBorrowService {
	RequestBorrowResponseDTO create(RequestBorrowDTO dto);

	Page<RequestBorrowResponseDTO> getAll(PageRequestDTO dto);

	Page<RequestBorrowResponseDTO> getByUserId(String id, PageRequestDTO dto);

	void updateStatusByAdmin(UpdateRequestBorrowDTO dto);
}
