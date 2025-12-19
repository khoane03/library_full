package com.dev.repository;

import com.dev.entity.BorrowDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BorrowDetailRepository extends JpaRepository<BorrowDetail, String> {
    List<BorrowDetail> findAllByBorrowId(String id);
}
