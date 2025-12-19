package com.dev.repository;

import com.dev.dto.response.BorrowStatsResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.dev.entity.Borrow;

import java.util.List;

@Repository
public interface BorrowRepository extends JpaRepository<Borrow, String> {
    boolean existsByCode(String code);

    Page<Borrow> findAllByUserId(String userId, Pageable pageable);

    @Query("""
                SELECT new com.dev.dto.response.BorrowStatsResponse(
                    TO_CHAR(b.borrowDate, 'YYYY-MM'),
                    COUNT(b)
                )
                FROM Borrow b
                GROUP BY TO_CHAR(b.borrowDate, 'YYYY-MM')
                ORDER BY TO_CHAR(b.borrowDate, 'YYYY-MM')
            """)
    List<BorrowStatsResponse> countBorrowByMonth();

}
