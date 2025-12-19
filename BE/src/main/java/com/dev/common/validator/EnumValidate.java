package com.dev.common.validator;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;

public class EnumValidate {

    public static <E extends Enum<E>> E isValidEnum(Class<E> enumClass, String value, ErrorMessage error) {
        try {
            return Enum.valueOf(enumClass, value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new AppException(error);
        }
    }
}
