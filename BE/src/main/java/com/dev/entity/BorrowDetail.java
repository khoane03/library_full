package com.dev.entity;

import com.dev.common.enums.BorrowStatusEnum;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;


@Entity
@Table(name = "borrow_detail")
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BorrowDetail extends BaseEntity {
    @ManyToOne
    @JoinColumn(name = "borrow_id")
    Borrow borrow;

    @ManyToOne
    @JoinColumn(name = "book_id")
    Books book;

    @Enumerated(EnumType.STRING)
    BorrowStatusEnum status;
}
