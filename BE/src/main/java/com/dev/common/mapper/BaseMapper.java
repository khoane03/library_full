package com.dev.common.mapper;

public interface BaseMapper<E, R, D> {
	E toEntity(R request);
	D toDto(E entity);
}
