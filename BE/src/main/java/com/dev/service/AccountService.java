package com.dev.service;

import java.text.ParseException;

import com.dev.entity.Account;
import org.springframework.data.domain.Page;

import com.dev.dto.request.AccountRequestDTO;
import com.dev.dto.request.LoginRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.AccountResponseDTO;
import com.dev.dto.response.AuthResponseDTO;

public interface AccountService {

	void initAdminAccount();

	AuthResponseDTO login(LoginRequestDTO dto);

	AuthResponseDTO refreshToken(String token) throws ParseException;

	AccountResponseDTO register(AccountRequestDTO dto);

	Page<AccountResponseDTO> getAllAccounts(PageRequestDTO dto);

	AccountResponseDTO getAccountById(String id);

	AccountResponseDTO updateAccount(String id, AccountRequestDTO dto);

	void toggleStatus(String id);

    Account getAccountLogin();

}
