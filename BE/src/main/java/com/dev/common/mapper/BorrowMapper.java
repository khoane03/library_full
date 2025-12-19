package com.dev.common.mapper;

import com.dev.dto.request.BorrowRequestDTO;
import com.dev.dto.response.BorrowResponseDTO;
import com.dev.entity.Borrow;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface BorrowMapper extends BaseMapper<Borrow, BorrowRequestDTO, BorrowResponseDTO>{
}
