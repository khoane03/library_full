package com.dev.entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import lombok.*;

@Entity
@Table(name = "rovoke_token")
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class RevokeToken extends BaseEntity {
	String jti;
	LocalDate expiryDate;
}
