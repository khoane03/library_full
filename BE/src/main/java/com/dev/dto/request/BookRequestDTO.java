package com.dev.dto.request;

import com.dev.common.constant.MessageConstant;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BookRequestDTO {

    @NotBlank(message = MessageConstant.CODE_NOT_BLANK)
    String code;

    @NotBlank(message = MessageConstant.NAME_NOT_BLANK)
    String name;

    String description;

    @NotBlank(message = MessageConstant.AUTHOR_NOT_BLANK)
    String author;

    @NotBlank(message = MessageConstant.PUBLISH_NOT_BLANK)
    String publish;

    @Min(value = 1950, message = MessageConstant.PUBLISH_YEAR_INVALID)
    @Max(value = 2025, message = MessageConstant.PUBLISH_YEAR_INVALID)
    Integer publicationYear;

    @Min(value = 1, message = MessageConstant.QUANTITY_TOTAL_INVALID)
    Integer quantityTotal;

    @Min(value = 0, message = MessageConstant.QUANTITY_AVAILABLE_INVALID)
    Integer quantityAvailable;

    @NotBlank(message = MessageConstant.CATEGORY_NOT_BLANK)
    String categoryId;
}
