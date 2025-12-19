package com.dev.service.impl;

import java.text.ParseException;
import java.util.Map;
import java.util.Set;

import com.dev.common.utils.PageableUtil;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.constant.AppConstant;
import com.dev.common.constant.MessageConstant;
import com.dev.common.enums.RoleEnums;
import com.dev.common.enums.UserStatusEnums;
import com.dev.common.mapper.AccountMapper;
import com.dev.dto.request.AccountRequestDTO;
import com.dev.dto.request.LoginRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.response.AccountResponseDTO;
import com.dev.dto.response.AuthResponseDTO;
import com.dev.entity.Account;
import com.dev.entity.Role;
import com.dev.repository.AccountRepository;
import com.dev.repository.RoleRepository;
import com.dev.service.AccountService;
import com.dev.service.JwtService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequiredArgsConstructor
@Slf4j
public class AccountServiceImpl implements AccountService {

    @Value("${define.admin_username}")
    String adminUsername;

    @Value("${define.admin_password}")
    String adminPassword;

    final AccountRepository accountRepository;
    final AccountMapper accountMapper;
    final RoleRepository roleRepository;
    final PasswordEncoder passwordEncoder;
    final JwtService jwtService;

    @Override
    public void initAdminAccount() {
        if (!roleRepository.existsByName(RoleEnums.ROLE_ADMIN)) {
            checkDuplicateUsername(adminUsername);
            accountRepository.save(Account.builder().username(adminUsername)
                    .password(passwordEncoder.encode(adminPassword))
                    .status(UserStatusEnums.ACTIVE)
                    .roles(Set.of(getOrCreateRole(RoleEnums.ROLE_ADMIN, MessageConstant.ROLE_ADMIN_DESCRIPTION)))
                    .build());
            log.warn("The default administrator account has been created: User Name : {}, Password : {}", adminUsername,
                    adminPassword);
            log.warn("Please change the password after logging in for the first time");
        }

    }

    @Override
    public AuthResponseDTO login(LoginRequestDTO dto) {
        Account account = accountRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new AppException(ErrorMessage.INCORRECT_USERNAME));
        if (!UserStatusEnums.ACTIVE.equals(account.getStatus())) {
            throw new AppException(ErrorMessage.ACC_INACTIVE);
        }
        if (!passwordEncoder.matches(dto.getPassword(), account.getPassword())) {
            throw new AppException(ErrorMessage.INCORRECT_PASSWORD);
        }
        Map<String, String> token = jwtService.generateToken(account);
        return AuthResponseDTO.builder().accessToken(token.get(AppConstant.ACCESS_TOKEN))
                .refreshToken(token.get(AppConstant.REFRESH_TOKEN)).build();
    }

    @Override
    public AuthResponseDTO refreshToken(String token) throws ParseException {
        String newToken = jwtService.refreshToken(token);
        return AuthResponseDTO.builder().accessToken(newToken).build();
    }

    @Override
    public AccountResponseDTO register(AccountRequestDTO dto) {

        checkDuplicateUsername(dto.getUsername());

        Account account = accountMapper.toEntity(dto);
        account.setPassword(passwordEncoder.encode(dto.getPassword()));
        account.setStatus(UserStatusEnums.ACTIVE);
        account.setRoles(Set.of(getOrCreateRole(RoleEnums.ROLE_USER, MessageConstant.ROLE_USER_DESCRIPTION)));

        return accountMapper.toDto(accountRepository.save(account));
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Page<AccountResponseDTO> getAllAccounts(PageRequestDTO dto) {
        Pageable pageable = PageableUtil.defaultPageable(dto, "updatedAt", "DESC");
        return accountRepository.findAll(pageable).map(accountMapper::toDto);
    }

    @Override
    public AccountResponseDTO getAccountById(String id) {
        return accountMapper.toDto(
                accountRepository.findById(id).orElseThrow(() -> new AppException(ErrorMessage.ACCOUNT_NOT_EXISTED)));
    }

    @Override
    public AccountResponseDTO updateAccount(String id, AccountRequestDTO dto) {
        // TODO Auto-generated method stub
        return null;
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public void toggleStatus(String id) {
        Account account = findAccountById(id);
        account.setStatus(UserStatusEnums.ACTIVE.equals(account.getStatus()) ? UserStatusEnums.INACTIVE : UserStatusEnums.ACTIVE);
        accountRepository.save(account);
    }

    @Override
    public Account getAccountLogin() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AppException(ErrorMessage.UNAUTHORIZED);
        }
        return accountRepository.findById(authentication.getName())
                .orElseThrow(() -> new AppException(ErrorMessage.ACCOUNT_NOT_EXISTED));

    }

    private Account findAccountById(String id) {
        return accountRepository.findById(id).orElseThrow(() -> new AppException(ErrorMessage.ACCOUNT_NOT_EXISTED));
    }

    private void checkDuplicateUsername(String username) {
        if (accountRepository.existsByUsername(username)) {
            throw new AppException(ErrorMessage.USER_ALREADY_EXISTED);
        }
    }

    private Role getOrCreateRole(RoleEnums roleName, String description) {
        return roleRepository.findByName(roleName)
                .orElseGet(() -> roleRepository.save(Role.builder().name(roleName).description(description).build()));
    }

}
