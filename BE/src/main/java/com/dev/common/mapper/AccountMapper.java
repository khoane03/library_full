package com.dev.common.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import com.dev.dto.request.AccountRequestDTO;
import com.dev.dto.response.AccountResponseDTO;
import com.dev.entity.Account;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = {RoleMapper.class} )
public interface AccountMapper extends BaseMapper<Account, AccountRequestDTO, AccountResponseDTO> {

}
