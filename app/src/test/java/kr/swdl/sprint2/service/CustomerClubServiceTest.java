package kr.swdl.sprint2.service;

import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.CustomerClubDTO;
import kr.swdl.sprint2.club.dto.CustomerClubDetailDTO;
import kr.swdl.sprint2.club.dto.CustomerClubRequestDTO;
import kr.swdl.sprint2.club.service.CustomerClubService;
import lombok.extern.log4j.Log4j2;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@Log4j2
@SpringBootTest
@Transactional
class CustomerClubServiceTest {

    @Autowired
    private CustomerClubService customerClubService;

    private final int TEST_FESTIVAL_NO = 141105; // 경남고성공룡세계엑스포
    private final int HOST_ACCOUNT_NO = 14;      // user14 (힐링러)
    private final int MEMBER_ACCOUNT_NO = 2;     // user02 (여행가김씨)
    private final String TEST_PURPOSE = "축제메이트";

    @Test
    @DisplayName("1. 모임 생성 및 내 모임 목록 / 축제별 목록 / 상세 조회 결과 확인")
    void addClubAndGetListTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);

        ClubListQuery query = createQuery(1);
        List<CustomerClubDTO> myClubs = customerClubService.getMyClubs(HOST_ACCOUNT_NO, TEST_PURPOSE, query);
        List<CustomerClubDTO> festivalClubs = customerClubService.getClubsByFestival(TEST_FESTIVAL_NO, TEST_PURPOSE, query);
        CustomerClubDetailDTO detail = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);

        log.info("내 모임 목록: {}", myClubs);
        log.info("축제별 모임 목록: {}", festivalClubs);
        log.info("모임 상세 조회: {}", detail);

        assertNotNull(detail);
        assertEquals("HOST", detail.getAttendRole());
        assertEquals(1, detail.getCurCount());
    }

    @Test
    @DisplayName("2. 모임 참가 후 상세 조회 결과 확인")
    void addAttendeeTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);

        customerClubService.addAttendee(clubNo, MEMBER_ACCOUNT_NO);

        CustomerClubDetailDTO detail = customerClubService.getClubDetailByFestival(clubNo, MEMBER_ACCOUNT_NO);
        log.info("참가 후 상세 결과: {}", detail);
        log.info("참여자 목록: {}", detail.getCustomerClubAttendeeDTO());

        assertEquals("MEMBER", detail.getAttendRole());
        assertEquals(2, detail.getCurCount());
    }

    @Test
    @DisplayName("3. 방장 위임 전/후 결과 확인")
    void delegateHostTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);
        customerClubService.addAttendee(clubNo, MEMBER_ACCOUNT_NO);

        log.info("위임 전 참여자 목록: {}",
                customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO).getCustomerClubAttendeeDTO());

        customerClubService.delegateHost(clubNo, HOST_ACCOUNT_NO, MEMBER_ACCOUNT_NO);

        CustomerClubDetailDTO oldHostView = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);
        CustomerClubDetailDTO newHostView = customerClubService.getClubDetailByFestival(clubNo, MEMBER_ACCOUNT_NO);

        log.info("위임 후 기존 방장 시점: {}", oldHostView);
        log.info("위임 후 새 방장 시점: {}", newHostView);

        assertEquals("MEMBER", oldHostView.getAttendRole());
        assertEquals("HOST", newHostView.getAttendRole());
    }

    @Test
    @DisplayName("4. 참여자 강퇴 후 인원 및 참여자 목록 확인")
    void kickAttendeeTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);
        customerClubService.addAttendee(clubNo, MEMBER_ACCOUNT_NO);

        log.info("강퇴 전 상세: {}", customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO));

        customerClubService.kickAttendee(clubNo, HOST_ACCOUNT_NO, MEMBER_ACCOUNT_NO);

        CustomerClubDetailDTO afterKick = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);
        log.info("강퇴 후 상세: {}", afterKick);
        log.info("강퇴 후 참여자 목록: {}", afterKick.getCustomerClubAttendeeDTO());

        assertEquals(1, afterKick.getCurCount());
    }

    @Test
    @DisplayName("5. 일반 참여자 탈퇴 후 결과 확인")
    void delNormalAttendeeTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);
        customerClubService.addAttendee(clubNo, MEMBER_ACCOUNT_NO);

        customerClubService.delAttendee(clubNo, MEMBER_ACCOUNT_NO);

        CustomerClubDetailDTO detail = customerClubService.getClubDetailByFestival(clubNo, MEMBER_ACCOUNT_NO);
        log.info("일반 참여자 탈퇴 후 상세: {}", detail);

        assertEquals("!Member", detail.getAttendRole());
        assertEquals(1, detail.getCurCount());
    }

    @Test
    @DisplayName("6. 방장 탈퇴 시 자동 위임 결과 확인")
    void delHostAutoDelegateTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);
        customerClubService.addAttendee(clubNo, MEMBER_ACCOUNT_NO);

        customerClubService.delAttendee(clubNo, HOST_ACCOUNT_NO);

        CustomerClubDetailDTO detail = customerClubService.getClubDetailByFestival(clubNo, MEMBER_ACCOUNT_NO);
        log.info("방장 탈퇴 후 남은 참여자 기준 상세: {}", detail);

        assertEquals("HOST", detail.getAttendRole());
        assertEquals(1, detail.getCurCount());
    }

    @Test
    @DisplayName("7. 마지막 1명(방장) 탈퇴 시 모임 비공개 처리 결과 확인")
    void delLastHostTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);

        customerClubService.delAttendee(clubNo, HOST_ACCOUNT_NO);

        CustomerClubDetailDTO detail = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);
        log.info("마지막 1명 탈퇴 후 조회 결과: {}", detail);

        assertNull(detail);
    }

    @Test
    @DisplayName("8. 모임 수정 및 삭제 결과 확인")
    void setAndDelClubTest() {
        int clubNo = createSampleClub(HOST_ACCOUNT_NO, 4);
        log.info("수정 전 상세: {}", customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO));

        CustomerClubRequestDTO updateDto = new CustomerClubRequestDTO();
        updateDto.setClubName("수정된 모임명");
        updateDto.setPurpose("음식메이트");
        updateDto.setMeetingDate(Timestamp.valueOf(LocalDateTime.now()));
        updateDto.setContents("내용 수정");
        updateDto.setMaxCount(6);

        customerClubService.setClub(clubNo, updateDto);

        CustomerClubDetailDTO updated = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);
        log.info("수정 후 상세: {}", updated);

        assertEquals("수정된 모임명", updated.getClubName());
        assertEquals(6, updated.getMaxCount());

        customerClubService.delClub(clubNo);
        CustomerClubDetailDTO deleted = customerClubService.getClubDetailByFestival(clubNo, HOST_ACCOUNT_NO);
        log.info("삭제 후 상세: {}", deleted);

        assertNull(deleted);
    }

    private ClubListQuery createQuery(int page) {
        ClubListQuery query = new ClubListQuery();
        query.setPage(page);
        query.setKeyword(null);
        return query;
    }

    private int createSampleClub(int hostAccountNo, int maxCount) {
        String uniqueName = "샘플모임_" + System.nanoTime();
        CustomerClubRequestDTO dto = new CustomerClubRequestDTO();
        dto.setFestivalNumber(TEST_FESTIVAL_NO);
        dto.setClubName(uniqueName);
        dto.setPurpose(TEST_PURPOSE);
        dto.setMeetingDate(Timestamp.valueOf(LocalDateTime.now())); // 최근 3일 조건 충족
        dto.setContents("테스트용");
        dto.setMaxCount(maxCount);

        customerClubService.addClub(dto, hostAccountNo);

        List<CustomerClubDTO> myClubs = customerClubService.getMyClubs(hostAccountNo, TEST_PURPOSE, createQuery(1));

        return myClubs.stream()
                .filter(c -> uniqueName.equals(c.getClubName()))
                .findFirst()
                .orElseThrow()
                .getClubNumber();
    }
}
