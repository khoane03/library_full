package com.dev.controller;

import java.text.ParseException;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dev.common.ApiResponse;
import com.dev.dto.request.AccountRequestDTO;
import com.dev.dto.request.LoginRequestDTO;
import com.dev.dto.request.TokenRequestDTO;
import com.dev.dto.response.AccountResponseDTO;
import com.dev.dto.response.AuthResponseDTO;
import com.dev.service.AccountService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {

	AccountService accountService;

	@PostMapping("/register")
	public ApiResponse<AccountResponseDTO> register(@Valid @RequestBody AccountRequestDTO dto) {
		return ApiResponse.success(accountService.register(dto));
	}

	@PostMapping("")
	public ApiResponse<AuthResponseDTO> login(@Valid @RequestBody LoginRequestDTO dto) {
		return ApiResponse.success(accountService.login(dto));
	}

	@PostMapping("/refresh")
	public ApiResponse<AuthResponseDTO> refresh(@RequestBody TokenRequestDTO dto) throws ParseException {
		return ApiResponse.success(accountService.refreshToken(dto.getToken()));
	}
}
