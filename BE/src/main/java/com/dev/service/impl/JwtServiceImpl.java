package com.dev.service.impl;

import java.text.ParseException;
import java.time.LocalDate;
import java.util.Date;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.constant.AppConstant;
import com.dev.entity.Account;
import com.dev.entity.RevokeToken;
import com.dev.entity.Role;
import com.dev.repository.AccountRepository;
import com.dev.repository.RevokeTokenRepository;
import com.dev.service.JwtService;
import com.nimbusds.jose.JOSEException;
import com.nimbusds.jose.JWSAlgorithm;
import com.nimbusds.jose.JWSHeader;
import com.nimbusds.jose.crypto.MACSigner;
import com.nimbusds.jose.crypto.MACVerifier;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;


@Service
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequiredArgsConstructor
public class JwtServiceImpl implements JwtService {

	@Value("${define.secret_key}")
	String secretKey;

	@Value("${define.access_exp_time}")
	Long accessExpTime;

	@Value("${define.refresh_exp_time}")
	Long refreshExpTime;

	final AccountRepository accountRepository;
	final RevokeTokenRepository revokeTokenRepository;

	@Override
	public Map<String, String> generateToken(Account account) {
		String accessToken = buildToken(account, accessExpTime, AppConstant.ACCESS_TOKEN);
		String refreshToken = buildToken(account, refreshExpTime, AppConstant.REFRESH_TOKEN);
		return Map.of(AppConstant.ACCESS_TOKEN, accessToken, AppConstant.REFRESH_TOKEN, refreshToken);
	}

	@Override
	public String refreshToken(String token) throws ParseException {
		validateToken(token, true);
		SignedJWT signedJWT = SignedJWT.parse(token);
		String accountId = signedJWT.getJWTClaimsSet().getSubject();

		var acc = accountRepository.findById(accountId)
				.orElseThrow(() -> new AppException(ErrorMessage.ACCOUNT_NOT_EXISTED));
		return buildToken(acc, accessExpTime, AppConstant.ACCESS_TOKEN);
	}

	@Override
	public void logout(String token) throws ParseException {
		SignedJWT signedJWT = SignedJWT.parse(token);
		String jti = signedJWT.getJWTClaimsSet().getJWTID();

		revokeTokenRepository.save(RevokeToken.builder().jti(jti).expiryDate(LocalDate.now()).build());
	}

	@Override
	public void validateToken(String token, boolean isRefreshToken) {
		try {
			SignedJWT signedJWT = SignedJWT.parse(token);
			JWTClaimsSet claims = signedJWT.getJWTClaimsSet();
			String tokenType = claims.getStringClaim(AppConstant.TOKEN_TYPE);

			// check secret key
			checkSignature(signedJWT);

			// check expiration
			checkExpiration(claims.getExpirationTime());

			// check revoke
			checkRevoke(claims.getJWTID());

			// check type
			checkType(isRefreshToken, tokenType);
		} catch (ParseException | JOSEException e) {
			throw new AppException(ErrorMessage.VALIDATE_TOKEN_FAIL);
		}
	}

	void checkSignature(SignedJWT signedJWT) throws JOSEException {

		if (!signedJWT.verify(new MACVerifier(secretKey.getBytes()))) {
			throw new AppException(ErrorMessage.INVALID_TOKEN);
		}
	}

	void checkExpiration(Date expiration) {

		if (expiration == null || expiration.before(new Date())) {
			throw new AppException(ErrorMessage.EXPIRED_TOKEN);
		}
	}

	void checkRevoke(String id) {
		if (revokeTokenRepository.existsByJti(id)) {
			throw new AppException(ErrorMessage.REVOKED_TOKEN);
		}
	}

	void checkType(boolean isRefreshToken, String tokenType) {
		if ((isRefreshToken && !AppConstant.REFRESH_TOKEN.equals(tokenType))
				|| (!isRefreshToken && !AppConstant.ACCESS_TOKEN.equals(tokenType))) {
			throw new AppException(ErrorMessage.INVALID_TOKEN);
		}
	}

	String buildToken(Account account, long exp, String type) {
		try {
			JWSHeader jwsHeader = new JWSHeader.Builder(JWSAlgorithm.HS512).build();

			JWTClaimsSet claimsSet = new JWTClaimsSet.Builder().subject(account.getId()).audience(AppConstant.AUDIENCE)
					.issueTime(new Date()).expirationTime(new Date(System.currentTimeMillis() + exp))
					.claim(AppConstant.SCOPE_ROLE, buildScopes(account.getRoles()))
					.claim(AppConstant.TOKEN_TYPE, type).jwtID(UUID.randomUUID().toString()).build();

			SignedJWT signedJWT = new SignedJWT(jwsHeader, claimsSet);

			signedJWT.sign(new MACSigner(secretKey.getBytes()));

			return signedJWT.serialize();
		} catch (JOSEException e) {
			throw new AppException(ErrorMessage.GENERATE_TOKEN_FAILED);
		}
	}

	String buildScopes(Set<Role> roles) {
		return roles.stream().map(role -> "" + role.getName()).collect(Collectors.joining(" "));
	}

}
