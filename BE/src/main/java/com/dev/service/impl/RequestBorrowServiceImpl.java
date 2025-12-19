package com.dev.service.impl;

import com.dev.Exception.AppException;
import com.dev.Exception.ErrorMessage;
import com.dev.common.enums.RequestBorrowEnum;
import com.dev.common.mapper.RequestBorrowMapper;
import com.dev.common.utils.PageableUtil;
import com.dev.common.validator.EnumValidate;
import com.dev.dto.request.BorrowRequestDTO;
import com.dev.dto.request.PageRequestDTO;
import com.dev.dto.request.RequestBorrowDTO;
import com.dev.dto.request.UpdateRequestBorrowDTO;
import com.dev.dto.response.BookDetailResponseDTO;
import com.dev.dto.response.RequestBorrowResponseDTO;
import com.dev.dto.response.UserInfo;
import com.dev.entity.Books;
import com.dev.entity.RequestBorrow;
import com.dev.entity.User;
import com.dev.repository.BookRepository;
import com.dev.repository.RequestBorrowRepository;
import com.dev.repository.UserRepository;
import com.dev.service.AccountService;
import com.dev.service.BorrowService;
import com.dev.service.RequestBorrowService;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class RequestBorrowServiceImpl implements RequestBorrowService {

	RequestBorrowRepository requestBorrowRepository;
	RequestBorrowMapper requestBorrowMapper;
	UserRepository userRepository;
	BookRepository bookRepository;
	AccountService accountService;
	BorrowService borrowService;

	@Override
	@Transactional
	public RequestBorrowResponseDTO create(RequestBorrowDTO dto) {
		RequestBorrow requestBorrow = RequestBorrow.builder().code(generateCode()).status(RequestBorrowEnum.PENDING)
				.requestDate(LocalDate.now()).returnDate(dto.getReturnDate()).reason(dto.getReason())
				.user(getUserLogin()).books(getAllBookByIds(dto.getBookIds())).build();

		return toRequestBorrowResponseDTO(requestBorrowRepository.save(requestBorrow));
	}

	@Override
	@PreAuthorize("hasRole('ADMIN')")
	public Page<RequestBorrowResponseDTO> getAll(PageRequestDTO dto) {
		Pageable pageable = PageableUtil.defaultPageable(dto, "updatedAt", "DESC");
		return requestBorrowRepository.findAll(pageable).map(this::toRequestBorrowResponseDTO);
	}

	@Override
	public Page<RequestBorrowResponseDTO> getByUserId(String id, PageRequestDTO dto) {
		Pageable pageable = PageableUtil.defaultPageable(dto, "updatedAt", "DESC");
		return requestBorrowRepository.findAllByUserId(id, pageable).map(this::toRequestBorrowResponseDTO);
	}

	@Override
	@Transactional
	@PreAuthorize("hasRole('ADMIN')")
	public void updateStatusByAdmin(UpdateRequestBorrowDTO dto) {
		RequestBorrow requestBorrow = requestBorrowRepository.findById(dto.getReqId())
				.orElseThrow(() -> new AppException(ErrorMessage.REQUEST_NOT_EXISTED));

		RequestBorrowEnum newStatus = EnumValidate.isValidEnum(RequestBorrowEnum.class, dto.getStatus(),
				ErrorMessage.INVALID_REQ_BORROW_STATUS);

		if (requestBorrow.getStatus().equals(RequestBorrowEnum.APPROVED)) {
			throw new AppException(HttpStatus.BAD_REQUEST, "Yêu cầu đã được phê duyệt, không thể cập nhật.");
		}

		requestBorrow.setStatus(newStatus);
		requestBorrow.setRejectReason(dto.getRejectReason());
		requestBorrow.setApprovedDate(LocalDate.now());
		requestBorrow.setApprover(getUserLogin());

		if (newStatus.equals(RequestBorrowEnum.APPROVED)) {
			List<String> bookIds = requestBorrow.getBooks().stream().map(Books::getId).toList();

			BorrowRequestDTO borrowRequestDTO = new BorrowRequestDTO(requestBorrow.getRequestDate(),
					requestBorrow.getUser().getId(), bookIds);

			borrowService.createBorrow(borrowRequestDTO);
		}

		requestBorrowRepository.save(requestBorrow);
	}

	private User getUserLogin() {
		String accountId = accountService.getAccountLogin().getId();
		return userRepository.findByAccountId(accountId)
				.orElseThrow(() -> new AppException(ErrorMessage.USER_NOT_EXISTED));
	}

	private List<Books> getAllBookByIds(List<String> ids) {
		List<Books> books = bookRepository.findAllById(ids);

		// Check input != output
		if (books.size() != ids.size()) {
			List<String> foundIds = books.stream().map(Books::getId).toList();
			List<String> missingIds = ids.stream().filter(id -> !foundIds.contains(id)).toList();

			throw new AppException(HttpStatus.BAD_REQUEST, "Sách không tồn tại: " + String.join(", ", missingIds));
		}
		return books;
	}

	private String generateCode() {
		String code;
		do {
			code = "YC" + UUID.randomUUID().toString().replace("-", "").substring(0, 6).toUpperCase();
		} while (requestBorrowRepository.existsByCode(code));
		return code;
	}

	private RequestBorrowResponseDTO toRequestBorrowResponseDTO(RequestBorrow dto) {
		RequestBorrowResponseDTO responseDTO = requestBorrowMapper.toDto(dto);
		responseDTO.setBorrower(
				UserInfo.builder().id(dto.getUser().getId()).fullName(dto.getUser().getFullName()).build());
		if (dto.getApprover() != null) {
			responseDTO.setApprover(
					UserInfo.builder().id(dto.getApprover().getId()).fullName(dto.getApprover().getFullName()).build());
		}
		List<BookDetailResponseDTO> bookInfos = dto.getBooks().stream()
				.map(book -> BookDetailResponseDTO.builder().bookId(book.getId()).name(book.getName()).build())
				.toList();
		responseDTO.setListBooks(bookInfos);
		return responseDTO;

	}

}
