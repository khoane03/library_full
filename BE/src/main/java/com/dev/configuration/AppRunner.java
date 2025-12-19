package com.dev.configuration;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import com.dev.service.AccountService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class AppRunner implements ApplicationRunner {

	AccountService accountService;

	@Override
	public void run(ApplicationArguments args) throws Exception {
		accountService.initAdminAccount();
	}
}
