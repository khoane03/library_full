package com.dev.common.mapper;

import com.dev.dto.request.RequestBorrowDTO;
import com.dev.dto.response.RequestBorrowResponseDTO;
import com.dev.entity.RequestBorrow;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface RequestBorrowMapper extends BaseMapper<RequestBorrow, RequestBorrowDTO, RequestBorrowResponseDTO> {
}
