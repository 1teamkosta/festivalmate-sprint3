package kr.swdl.sprint2.club.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.ClubMemberReviewRequestDTO;
import kr.swdl.sprint2.club.dto.CustomerClubDTO;
import kr.swdl.sprint2.club.dto.CustomerClubDetailDTO;
import kr.swdl.sprint2.club.dto.CustomerClubRequestDTO;
import kr.swdl.sprint2.club.service.CustomerClubService;
import lombok.RequiredArgsConstructor;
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
            @RequestParam int accountNumber,
            @RequestParam(required = false) String purpose,
            @ModelAttribute ClubListQuery query
    ) {
        List<CustomerClubDTO> result = customerClubService.getMyClubs(accountNumber, purpose, query);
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
            @RequestParam int accountNumber
    ) {
        return customerClubService.getClubDetailByFestival(clubNumber, accountNumber);
    }

    // 4. 모임 생성
    @PostMapping("/club")
    public void addClub(
            @RequestBody CustomerClubRequestDTO dto,
            @RequestParam int accountNumber
    ) {
        customerClubService.addClub(dto, accountNumber);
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
    @DeleteMapping("/club/{clubNumber}")
    public void delClub(@PathVariable int clubNumber) {
        customerClubService.delClub(clubNumber);
    }

    // 7. 모임 참가
    @PostMapping("/club/{clubNumber}/attendees")
    public void addAttendee(
            @PathVariable int clubNumber,
            @RequestParam int accountNumber
    ) {
        customerClubService.addAttendee(clubNumber, accountNumber);
    }

    // 8. 모임 탈퇴
    @DeleteMapping("/club/{clubNumber}/attendees")
    public void delAttendee(
            @PathVariable int clubNumber,
            @RequestParam int accountNumber
    ) {
        customerClubService.delAttendee(clubNumber, accountNumber);
    }

    // 9. 방장 위임
    @PutMapping("/club/{clubNumber}/host/{targetAccountNumber}")
    public void delegateHost(
            @PathVariable int clubNumber,
            @RequestParam int hostAccountNumber,
            @PathVariable int targetAccountNumber
    ) {
        customerClubService.delegateHost(clubNumber, hostAccountNumber, targetAccountNumber);
    }

    // 10. 참여자 강퇴
    @PutMapping("/club/{clubNumber}/attendees/{targetAccountNumber}/kick")
    public void kickAttendee(
            @PathVariable int clubNumber,
            @RequestParam int hostAccountNumber,
            @PathVariable int targetAccountNumber
    ) {
        customerClubService.kickAttendee(clubNumber, hostAccountNumber, targetAccountNumber);
    }

    // 11. 참여자 인기도 평가
    @PostMapping("/club/{clubNumber}/popularity")
    public void reviewMember(
            @PathVariable int clubNumber,
            @RequestParam int accountNumber,
            @RequestBody ClubMemberReviewRequestDTO request
    ) {
        customerClubService.reviewMember(
                clubNumber,
                accountNumber,
                request.getReviewedAccountNumber(),
                request.getPoint()
        );
    }
}
