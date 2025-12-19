package com.dev.entity;

import java.time.LocalDate;
import java.util.List;


import com.dev.common.enums.RequestBorrowEnum;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Table(name = "request_borrow")
@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class RequestBorrow extends BaseEntity {

	@Column(name = "code")
	String code;

	@Column(name = "status")
	@Enumerated(EnumType.STRING)
	RequestBorrowEnum status;

	@Column(name = "request_date")
	LocalDate requestDate;

	@Column(name = "return_date")
	LocalDate returnDate;

	@Column(name = "reason")
	String reason;

	@Column(name = "approved_date")
	LocalDate approvedDate;

    @Column(name = "rejectReason")
    String rejectReason;

	@ManyToOne
	@JoinColumn(name = "user_id")
	User user;

	@ManyToOne
	@JoinColumn(name = "approved_id")
	User approver;

	@ManyToMany(fetch = FetchType.EAGER)
	@JoinTable(name = "request_borrow_detail", joinColumns = @JoinColumn(name = "req_id"), inverseJoinColumns = @JoinColumn(name = "book_id"))
	List<Books> books;

}
