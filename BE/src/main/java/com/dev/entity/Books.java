package com.dev.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Entity
@Table(name = "books")
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Books extends BaseEntity {
	@Column(name = "code")
	String code;
	
	@Column(name = "name")
	String name;
	
	@Column(name = "description")
	String description;
	
	@Column(name = "author")
	String author;
	
	@Column(name = "publish")
	String publish;
	
	@Column(name = "publication_year")
	Integer publicationYear;
	
	@Column(name = "quantity_total")
	Integer quantityTotal;
	
	@Column(name = "quantity_available")
	Integer quantityAvailable;
	
	@ManyToOne
	@JoinColumn(name = "category_id")
	Category category;

}
