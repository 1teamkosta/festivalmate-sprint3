package kr.swdl.sprint2.club.controller;

import com.github.pagehelper.PageInfo;
// [추가] JWT 시큐리티 필터에서 검증된 사용자 정보를 받기 위해 import
import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.ClubMemberReviewRequestDTO;
import kr.swdl.sprint2.club.dto.CustomerClubDTO;
import kr.swdl.sprint2.club.dto.CustomerClubDetailDTO;
import kr.swdl.sprint2.club.dto.CustomerClubRequestDTO;
import kr.swdl.sprint2.club.service.CustomerClubService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class CustomerClubRestController {

    private final CustomerClubService customerClubService;

    // 1. 내 모임 목록 조회
    @GetMapping("/club/myClubs")
    public PageInfo<CustomerClubDTO> getMyClubs(
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user,
            @RequestParam(required = false) String purpose,
            @ModelAttribute ClubListQuery query
    ) {
        List<CustomerClubDTO> result = customerClubService.getMyClubs(user.getAccountNumber(), purpose, query);
        return new PageInfo<>(result);
    }

    // 2. 축제별 모임 목록 조회
    @GetMapping("/club/festival/{festivalNumber}")
    public PageInfo<CustomerClubDTO> getClubsByFestival(
            @PathVariable int festivalNumber,
            @RequestParam(required = false) String purpose,
            @ModelAttribute ClubListQuery query
    ) {
        List<CustomerClubDTO> result = customerClubService.getClubsByFestival(festivalNumber, purpose, query);
        return new PageInfo<>(result);
    }

    // 3. 모임 상세 조회
    @GetMapping("/club/{clubNumber}")
    public CustomerClubDetailDTO getClubDetailByFestival(
            @PathVariable int clubNumber,
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user
    ) {
        return customerClubService.getClubDetailByFestival(clubNumber, user.getAccountNumber());
    }

    // 4. 모임 생성
    @PostMapping("/club")
    public void addClub(
            @RequestBody CustomerClubRequestDTO dto,
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user
    ) {
        customerClubService.addClub(dto, user.getAccountNumber());
    }

    // 5. 모임 수정
    @PutMapping("/club/{clubNumber}")
    public void setClub(
            @PathVariable int clubNumber,
            @RequestBody CustomerClubRequestDTO dto
    ) {
        customerClubService.setClub(clubNumber, dto);
    }

    // 6. 모임 삭제
    @PutMapping("/club/{clubNumber}/status")
    public void delClub(@PathVariable int clubNumber) {
        customerClubService.delClub(clubNumber);
    }

    // 7. 모임 참가
    @PostMapping("/club/{clubNumber}/attendees")
    public void addAttendee(
            @PathVariable int clubNumber,
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user
    ) {
        customerClubService.addAttendee(clubNumber, user.getAccountNumber());
    }

    // 8. 모임 탈퇴
    @DeleteMapping("/club/{clubNumber}/attendees")
    public void delAttendee(
            @PathVariable int clubNumber,
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user
    ) {
        customerClubService.delAttendee(clubNumber, user.getAccountNumber());
    }

    // 9. 방장 위임
    @PutMapping("/club/{clubNumber}/host/{targetAccountNumber}")
    public void setHost(
            @PathVariable int clubNumber,
            // [수정] 프론트 hostAccountNumber 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user,
            @PathVariable int targetAccountNumber
    ) {
        customerClubService.setHost(clubNumber, user.getAccountNumber(), targetAccountNumber);
    }

    // 10. 참여자 강퇴
    @PutMapping("/club/{clubNumber}/attendees/{targetAccountNumber}/kick")
    public void kickAttendee(
            @PathVariable int clubNumber,
            // [수정] 프론트 hostAccountNumber 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user,
            @PathVariable int targetAccountNumber
    ) {
        customerClubService.kickAttendee(clubNumber, user.getAccountNumber(), targetAccountNumber);
    }

    // 11. 참여자 인기도 평가
    @PostMapping("/club/{clubNumber}/popularity")
    public void reviewMember(
            @PathVariable int clubNumber,
            // [수정] 프론트 파라미터 대신 JWT 인증 객체에서 회원번호 추출
            @AuthenticationPrincipal UserLoginDetail user,
            @RequestBody ClubMemberReviewRequestDTO request
    ) {
        customerClubService.reviewMember(
                clubNumber,
                user.getAccountNumber(),
                request.getReviewedAccountNumber(),
                request.getPoint()
        );
    }
}
