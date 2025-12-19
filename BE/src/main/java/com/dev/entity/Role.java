package com.dev.entity;
import java.util.Set;

import com.dev.common.enums.RoleEnums;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Table(name = "role")
@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Role extends BaseEntity {
	
	@Column(name = "name")
	@Enumerated(EnumType.STRING)
	RoleEnums name;
	
	@Column(name = "description")
	String description;
	
	@ManyToMany(mappedBy = "roles")
	Set<Account> accounts;
}
