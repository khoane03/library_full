package com.dev.service;

import com.dev.dto.request.BorrowRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UpdateBookStatusRequestDTO;
import com.dev.dto.response.BorrowResponseDTO;
import org.springframework.data.domain.Page;

public interface BorrowService {

    BorrowResponseDTO createBorrow(BorrowRequestDTO borrowRequestDTO);

    BorrowResponseDTO updateBorrow(String borrowId, UpdateBookStatusRequestDTO dto);

    Page<BorrowResponseDTO> getAllBorrows(PageRequestDTO page);
    
    Page<BorrowResponseDTO> getByUserId(PageRequestDTO page, String id);
}
