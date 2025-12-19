package com.dev.service.impl;

import com.dev.common.utils.PageableUtil;
import com.dev.service.AccountService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.mapper.UserMapper;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.UserRequestDTO;
import com.dev.dto.response.UserResponseDTO;
import com.dev.entity.Account;
import com.dev.entity.User;
import com.dev.repository.UserRepository;
import com.dev.service.UserService;

import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import java.util.UUID;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    UserRepository userRepository;
    UserMapper userMapper;
    AccountService accountService;

    @Override
    @Transactional
    public UserResponseDTO createUser(UserRequestDTO dto) {
        Account account = accountService.getAccountLogin();
        validateUserCreation(account.getId(), dto.getEmail(), dto.getPhone());

        User user = userMapper.toEntity(dto);
        user.setCode(generateCode());
        user.setAccount(account);
        return userMapper.toDto(userRepository.save(user));
    }

    @Override
    public UserResponseDTO getUserLogin() {
        String account_id = accountService.getAccountLogin().getId();
        User user = userRepository.findByAccountId(account_id)
                .orElseThrow(() -> new AppException(ErrorMessage.USER_NOT_EXISTED));
        return userMapper.toDto(user);
    }

	@Override
	public UserResponseDTO getUserById(String id) {
		return userMapper.toDto(userRepository.findById(id)
				.orElseThrow(() -> new AppException(ErrorMessage.USER_NOT_EXISTED)));
	}

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Page<UserResponseDTO> getAllUser(PageRequestDTO dto) {
        Pageable pageable = PageableUtil.defaultPageable(dto, "createdAt", "DESC");
        return userRepository.findAll(pageable).map(userMapper::toDto);
    }

    private void validateUserCreation(String accountId, String email, String phone) {
        if (userRepository.existsByAccountId(accountId)) {
            throw new AppException(ErrorMessage.USER_ALREADY_EXISTED);
        }
        if (userRepository.existsByEmail(email)) {
            throw new AppException(ErrorMessage.EMAIL_ALREADY_EXISTED);
        }
        if (userRepository.existsByPhone(phone)) {
            throw new AppException(ErrorMessage.PHONE_ALREADY_EXISTED);
        }
    }

    private String generateCode() {
        String code;
        do {
            code = "US" + UUID.randomUUID().toString()
                    .replace("-", "")
                    .substring(0, 6)
                    .toUpperCase();
        } while (userRepository.existsByCode(code));
        return code;
    }

}
