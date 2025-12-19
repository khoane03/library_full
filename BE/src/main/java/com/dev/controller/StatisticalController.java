package com.dev.controller;

import com.dev.common.ApiResponse;
import com.dev.dto.response.StatisticalResponseDTO;
import com.dev.service.StatisticalService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/statistical")
public class StatisticalController {

    StatisticalService statisticalService;

    @GetMapping()
    public ApiResponse<StatisticalResponseDTO> statistical() {
        return ApiResponse.success(statisticalService.getStatisticalResponseDTO());
    }
}
