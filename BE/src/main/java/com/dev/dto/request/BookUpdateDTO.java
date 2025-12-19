package com.dev.dto.request;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BookUpdateDTO {

    String code;

    String name;

    String description;

    String author;

    String publish;

    Integer publicationYear;

    Integer quantityTotal;

    Integer quantityAvailable;

    String categoryId;
}
