package com.dev.common.mapper;

import com.dev.dto.request.BookRequestDTO;
import com.dev.dto.request.BookUpdateDTO;
import com.dev.dto.response.BookResponseDTO;
import com.dev.entity.Books;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE,
        uses = {CategoryMapper.class})
public interface BookMapper extends BaseMapper<Books, BookRequestDTO, BookResponseDTO> {

    void toUpdate(@MappingTarget Books books, BookUpdateDTO dto);
}
