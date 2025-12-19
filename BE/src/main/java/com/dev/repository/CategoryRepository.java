package com.dev.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.dev.entity.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, String>{

	boolean existsByName(String name);

}
