package com.dev.common.utils;

import com.dev.dto.request.PageRequestDTO;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public class PageableUtil {
    public static Pageable defaultPageable(PageRequestDTO dto, String sortBy, String sortOrder) {
        String sortField = (sortBy == null || sortBy.isBlank()) ? "id" : sortBy;
        Sort.Direction direction =
                (sortOrder != null && sortOrder.equalsIgnoreCase("asc"))
                        ? Sort.Direction.ASC
                        : Sort.Direction.DESC;

        Sort sort = Sort.by(direction, sortField);
        return PageRequest.of(dto.getPage() - 1, dto.getSize(), sort);
    }
}
