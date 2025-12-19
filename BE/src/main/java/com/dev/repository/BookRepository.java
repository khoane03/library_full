package com.dev.repository;

import com.dev.dto.response.BookCategoryCountResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.dev.entity.Books;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Books, String> {

    boolean existsByCode(String code);

    boolean existsByNameAndAuthor(String name, String author);

    @Query("""
                SELECT new com.dev.dto.response.BookCategoryCountResponse(c.name, COUNT(b))
                FROM Books b
                JOIN b.category c
                GROUP BY c.name
                ORDER BY c.name
            """)
    List<BookCategoryCountResponse> countBooksByCategory();
}
