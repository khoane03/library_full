package com.dev.service;

import java.text.ParseException;
import java.util.Map;

import com.dev.entity.Account;

public interface JwtService {
	Map<String, String> generateToken(Account account);

	String refreshToken(String token) throws ParseException;

	void logout(String token) throws ParseException;

	void validateToken(String token, boolean isRefreshToken);
}
