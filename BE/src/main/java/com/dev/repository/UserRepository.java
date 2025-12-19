package com.dev.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dev.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, String> {

	boolean existsByCode(String code);

	Optional<User> findByAccountId(String account_id);

	boolean existsByAccountId(String id);

    boolean existsByEmail(String email);

    boolean existsByPhone(String phone);
}
