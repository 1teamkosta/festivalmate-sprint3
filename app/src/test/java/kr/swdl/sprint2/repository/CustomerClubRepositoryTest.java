package kr.swdl.sprint2.repository;

import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.repository.ClubRepository;
import kr.swdl.sprint2.club.vo.Attendee;
import kr.swdl.sprint2.club.vo.Club;
import kr.swdl.sprint2.util.properties.Purpose;
import lombok.extern.log4j.Log4j2;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;

@Log4j2
@SpringBootTest
@Transactional
public class CustomerClubRepositoryTest {

    @Autowired
    private ClubRepository clubRepository;

    @Autowired
    private Purpose purpose;

    // 1. 내 모임 조회
    @Test
    void getMyClubs() {
        insertTempClub(LocalDateTime.now(), 2);
        List<Club> result = clubRepository.getMyClubs(2, purpose.festival(), ClubListQuery.builder().build());
        log.info("getMyClubs: {}", result);
        Assertions.assertTrue(result.size() > 0);
    }

    @Test
    void getMyClubs_NotFound() {
        Assertions.assertTrue(
                clubRepository.getMyClubs(99999999, purpose.festival(), ClubListQuery.builder().build()).isEmpty()
        );
    }

    // 2. 축제별 모임 조회
    @Test
    void getClubsByFestival() {
        insertTempClub(LocalDateTime.now().plusDays(1), 17);
        List<Club> result = clubRepository.getClubsByFestival(4127769, purpose.festival(), ClubListQuery.builder().build());
        log.info("getClubsByFestival: {}", result);
        Assertions.assertTrue(result.size() > 0);
    }

    @Test
    void getClubsByFestival_NotFound() {
        Assertions.assertTrue(
                clubRepository.getClubsByFestival(99999999, purpose.festival(), ClubListQuery.builder().build()).isEmpty()
        );
    }

    // 3. 모임 등록
    @Test
    void addClub() {
        Club club = Club.builder()
                .clubName("테스트 모임")
                .purpose(purpose.festival())
                .meetingDate(Timestamp.valueOf(LocalDateTime.now().plusDays(1)))
                .contents("테스트 내용")
                .maxCount(6)
                .festivalNumber(4127769)
                .build();

        int result = clubRepository.addClub(club);
        log.info("addClub result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void addClub_Fail() {
        Club invalidClub = Club.builder()
                .clubName("실패 모임")
                .purpose(purpose.festival())
                .meetingDate(Timestamp.valueOf(LocalDateTime.now().plusDays(1)))
                .contents("없는 축제 번호")
                .maxCount(6)
                .festivalNumber(99999999)
                .build();

        Assertions.assertThrows(DataIntegrityViolationException.class, () -> clubRepository.addClub(invalidClub));
    }

    // 4. 방장 등록
    @Test
    void addHostRole() {
        Club club = Club.builder()
                .clubName("시퀀스용 모임")
                .purpose(purpose.festival())
                .meetingDate(Timestamp.valueOf(LocalDateTime.now().plusDays(1)))
                .contents("테스트")
                .maxCount(4)
                .festivalNumber(4127769)
                .build();
        clubRepository.addClub(club);

        int result = clubRepository.addHostRole(2);
        log.info("addHostRole result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void addHostRole_Fail() {
        Club club = Club.builder()
                .clubName("시퀀스용 모임")
                .purpose(purpose.festival())
                .meetingDate(Timestamp.valueOf(LocalDateTime.now().plusDays(1)))
                .contents("테스트")
                .maxCount(4)
                .festivalNumber(4127769)
                .build();
        clubRepository.addClub(club);

        Assertions.assertThrows(DataIntegrityViolationException.class, () -> clubRepository.addHostRole(99999999));
    }

    // 5. 모임 상세 조회
    @Test
    void getClubDetailByFestival() {
        Club detail = clubRepository.getClubDetailByFestival(29);
        log.info("getClubDetailByFestival: {}", detail);
        Assertions.assertNotNull(detail);
    }

    @Test
    void getClubDetailByFestival_NotFound() {
        Assertions.assertNull(clubRepository.getClubDetailByFestival(99999999));
    }

    // 6. 모임 참여자 목록 조회
    @Test
    void getClubAttendeesByFestival() {
        List<Attendee> attendees = clubRepository.getClubAttendeesByFestival(29);
        log.info("getClubAttendeesByFestival: {}", attendees);
        Assertions.assertFalse(attendees.isEmpty());
    }

    @Test
    void getClubAttendeesByFestival_NotFound() {
        Assertions.assertTrue(clubRepository.getClubAttendeesByFestival(99999999).isEmpty());
    }

    // 7. 참여 상태 단건 조회
    @Test
    void getAttendeeStatus() {
        Attendee attendee = clubRepository.getAttendeeStatus(29, 17);
        log.info("getAttendeeStatus: {}", attendee);
        Assertions.assertNotNull(attendee);
    }

    @Test
    void getAttendeeStatus_NotFound() {
        Assertions.assertNull(clubRepository.getAttendeeStatus(29, 2));
    }

    // 8. 모임 참가
    @Test
    void addAttendee() {
        int result = clubRepository.addAttendee(29, 2);
        log.info("addAttendee result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void addAttendee_Fail() {
        Assertions.assertThrows(DataIntegrityViolationException.class,
                () -> clubRepository.addAttendee(99999999, 2));
    }

    // 9. 모임 탈퇴
    @Test
    void delAttendee() {
        int result = clubRepository.delAttendee(29, 3);
        log.info("delAttendee result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void delAttendee_Fail() {
        Assertions.assertEquals(0, clubRepository.delAttendee(29, 2));
    }

    // 10. 참여자 역할 변경
    @Test
    void setAttendeeRole() {
        int result = clubRepository.setAttendeeRole(29, 3, 0);
        log.info("setAttendeeRole result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void setAttendeeRole_Fail() {
        Assertions.assertEquals(0, clubRepository.setAttendeeRole(29, 2, 0));
    }

    // 11. 모임 삭제(비활성화)
    @Test
    void delClub() {
        int result = clubRepository.delClub(29);
        log.info("delClub result: {}", result);
        Assertions.assertEquals(1, result);
    }

    @Test
    void delClub_Fail() {
        Assertions.assertEquals(0, clubRepository.delClub(99999999));
    }

    private void insertTempClub(LocalDateTime meetingDate, int hostAccount) {
        Club club = Club.builder()
                .clubName("테스트 모임")
                .purpose(purpose.festival())
                .meetingDate(Timestamp.valueOf(meetingDate))
                .contents("테스트 내용")
                .maxCount(6)
                .festivalNumber(4127769)
                .build();
        clubRepository.addClub(club);
        clubRepository.addHostRole(hostAccount);
    }
}
