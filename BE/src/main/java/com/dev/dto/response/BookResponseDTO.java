package com.dev.dto.response;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BookResponseDTO {
    String id;
    String code;
    String name;
    String description;
    String author;
    String publish;
    Integer publicationYear;
    Integer quantityTotal;
    Integer quantityAvailable;
    CategoryResponseDTO category;
    LocalDate createdAt;
    LocalDate updatedAt;
}
