package com.dev.configuration;

import java.util.Objects;

import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

import com.dev.service.JwtService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class CustomJwtDecode implements JwtDecoder {
	@Value("${define.secret_key}")
	String secretKey;

	final JwtService jwtService;

	NimbusJwtDecoder nimbusJwtDecoder = null;

	@Override
	public Jwt decode(String token) throws JwtException {
		jwtService.validateToken(token, false);

		if (Objects.isNull(nimbusJwtDecoder)) {
			nimbusJwtDecoder = NimbusJwtDecoder
					.withSecretKey(new SecretKeySpec(secretKey.getBytes(), MacAlgorithm.HS512.getName()))
					.macAlgorithm(MacAlgorithm.HS512).build();
		}
		return nimbusJwtDecoder.decode(token);
	}

	
}
