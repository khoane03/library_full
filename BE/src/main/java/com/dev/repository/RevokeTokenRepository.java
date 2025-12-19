package com.dev.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dev.entity.RevokeToken;

@Repository
public interface RevokeTokenRepository extends JpaRepository<RevokeToken, String> {
	boolean existsByJti(String id);
}
