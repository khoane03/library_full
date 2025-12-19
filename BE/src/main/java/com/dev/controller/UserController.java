package com.dev.controller;

import java.util.Collection;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dev.common.ApiResponse;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UserRequestDTO;
import com.dev.dto.response.UserResponseDTO;
import com.dev.service.UserService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/user")
public class UserController {

	UserService userService;

	@PostMapping("")
	public ApiResponse<UserResponseDTO> addUser(@Valid @RequestBody UserRequestDTO dto) {
		return ApiResponse.success(userService.createUser(dto));
	}

	@GetMapping("")
	public ApiResponse<UserResponseDTO> getUser() {
		return ApiResponse.success(userService.getUserLogin());
	}

	@GetMapping("/all")
	public ApiResponse<Collection<UserResponseDTO>> getAllUser(@ModelAttribute PageRequestDTO dto) {
		return ApiResponse.page(userService.getAllUser(dto));
	}
	
	@GetMapping("/{id}")
	public ApiResponse<UserResponseDTO> getUserById(@PathVariable("id") String id) {
		return ApiResponse.success(userService.getUserById(id));
	}
}
