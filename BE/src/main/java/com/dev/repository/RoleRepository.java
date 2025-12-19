package com.dev.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dev.common.enums.RoleEnums;
import com.dev.entity.Role;

@Repository
public interface RoleRepository extends JpaRepository<Role, String> {

	boolean existsByName(RoleEnums name);

	Optional<Role> findByName(RoleEnums roleName);

}
