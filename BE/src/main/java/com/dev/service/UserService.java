package com.dev.service;

import org.springframework.data.domain.Page;

import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UserRequestDTO;
import com.dev.dto.response.UserResponseDTO;

public interface UserService {
    UserResponseDTO createUser(UserRequestDTO dto);

    UserResponseDTO getUserLogin();
    
    UserResponseDTO getUserById(String id);

    Page<UserResponseDTO> getAllUser(PageRequestDTO dto);
}
