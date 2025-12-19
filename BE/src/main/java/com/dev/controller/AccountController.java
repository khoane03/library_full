package com.dev.controller;

import java.util.Collection;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dev.common.ApiResponse;
import com.dev.common.constant.AppConstant;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.AccountResponseDTO;
import com.dev.service.AccountService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/account")
public class AccountController {
	
	AccountService accountService;
	
	@GetMapping("/all")
	public ApiResponse<Collection<AccountResponseDTO>> getAllAccounts(@ModelAttribute PageRequestDTO dto){
		return ApiResponse.page(accountService.getAllAccounts(dto));
	}
	
	@GetMapping("/{id}")
	public ApiResponse<AccountResponseDTO> getAccountById(@PathVariable String id){
		return ApiResponse.success(accountService.getAccountById(id));
	}
	
	@PostMapping("/change-status/{id}")
	public ApiResponse<String> changeStatus(@PathVariable("id") String id){
		accountService.toggleStatus(id);
		return ApiResponse.success(AppConstant.SUCCESS);
	}

}
