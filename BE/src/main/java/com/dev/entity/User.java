package com.dev.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Table(name = "users")
@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class User extends BaseEntity {
	
	@Column(name = "code", unique = true)
	String code;
	
	@Column(name = "full_name")
	String fullName;

	@Column(name = "email", unique = true)
	String email;

	@Column(name = "address")
	String address;

	@Column(name = "phone")
	String phone;
	
	@Column(name = "dob")
	LocalDate dob;
	
	@Column(name = "gender")
	String gender;
	
	@OneToOne
	@JoinColumn(name = "account_id")
	Account account;
}
