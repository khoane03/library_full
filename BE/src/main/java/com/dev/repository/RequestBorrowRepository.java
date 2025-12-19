package com.dev.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dev.entity.RequestBorrow;

@Repository
public interface RequestBorrowRepository extends JpaRepository<RequestBorrow, String>{

    boolean existsByCode(String code);

	Page<RequestBorrow> findAllByUserId(String id, Pageable pageable);
}
