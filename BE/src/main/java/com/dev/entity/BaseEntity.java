package com.dev.entity;

import java.time.LocalDate;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Getter
@Setter
@MappedSuperclass
@FieldDefaults(level = AccessLevel.PRIVATE)
public abstract class BaseEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	String id;
	
	@Column(name = "created_at")
	@CreationTimestamp
	LocalDate createdAt;
	
	@Column(name = "updated_at")
	@UpdateTimestamp
	LocalDate updatedAt;

}
