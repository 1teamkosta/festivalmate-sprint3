package kr.swdl.sprint2.club.service;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.*;
import kr.swdl.sprint2.club.repository.ClubRepository;
import kr.swdl.sprint2.club.vo.Attendee;
import kr.swdl.sprint2.club.vo.Club;
import kr.swdl.sprint2.user.repository.CustomerPopularityRepository;
import kr.swdl.sprint2.user.vo.CustomerPopularity;
import kr.swdl.sprint2.util.pagination.Pagination;
import kr.swdl.sprint2.util.properties.AttendeeRole;
import kr.swdl.sprint2.util.properties.PageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerClubService {

    private final CustomerPopularityRepository customerPopularityRepository;
    private final ClubRepository clubRepository;
    private final PageProperties pageProperties;
    private final AttendeeRole attendeeRole;
    SimpleDateFormat formatter = new SimpleDateFormat("yyyy.MM.dd");
    SimpleDateFormat createdTime = new SimpleDateFormat("yyyy.MM.dd HH:mm:ss");

    public List<CustomerClubDTO> getMyClubs(int accountNumber, String purpose, ClubListQuery query) {
        List<CustomerClubDTO> list = new ArrayList<>();

        String keyword = query.getKeyword();
        if (keyword != null && keyword.isBlank()) {
            return list;
        }

        List<Club> clubs = Pagination.execute(
                query.getPage(),
                pageProperties.pageSize(),
                "c.meeting_date",
                "ASC",
                () -> clubRepository.getMyClubs(accountNumber, purpose, query)
        );

        PageInfo<Club> pageInfo = new PageInfo<>(clubs);

        for (Club club : clubs) {
            list.add(
                    CustomerClubDTO.builder()
                            .clubNumber(club.getClubNumber())
                            .clubName(club.getClubName())
                            .purpose(club.getPurpose())
                            .curCount(club.getCurCount())
                            .maxCount(club.getMaxCount())
                            .meetingDate(createdTime.format(club.getMeetingDate()))
                            .build()
            );
        }

        Page<CustomerClubDTO> result = new Page<>(
                pageInfo.getPageNum(),
                pageInfo.getPageSize()
        );
        result.setTotal(pageInfo.getTotal());
        result.addAll(list);

        return result;
    }

    public List<CustomerClubDTO> getClubsByFestival(int festivalNumber, String purpose, ClubListQuery query) {
        List<CustomerClubDTO> list = new ArrayList<>();

        String keyword = query.getKeyword();
        if (keyword != null && keyword.isBlank()) {
            return list;
        }

        List<Club> clubs = Pagination.execute(
                query.getPage(),
                pageProperties.pageSize(),
                "c.meeting_date",
                "ASC",
                () -> clubRepository.getClubsByFestival(festivalNumber, purpose, query)
        );

        PageInfo<Club> pageInfo = new PageInfo<>(clubs);

        for (Club club : clubs) {
            list.add(
                    CustomerClubDTO.builder()
                            .clubNumber(club.getClubNumber())
                            .clubName(club.getClubName())
                            .festivalNumber(club.getFestivalNumber())
                            .purpose(club.getPurpose())
                            .curCount(club.getCurCount())
                            .maxCount(club.getMaxCount())
                            .meetingDate(createdTime.format(club.getMeetingDate()))
                            .build()
            );
        }

        Page<CustomerClubDTO> result = new Page<>(
                pageInfo.getPageNum(),
                pageInfo.getPageSize()
        );
        result.setTotal(pageInfo.getTotal());
        result.addAll(list);

        return result;
    }


    public CustomerClubDetailDTO getClubDetailByFestival(int clubNumber, int accountNumber) {
        Club club = clubRepository.getClubDetailByFestival(clubNumber);
        if (club == null || club.getClubNumber() == 0) {
            return null; // 추후 예외처리 수정예정
        }

        Attendee memberStatus = clubRepository.getAttendeeStatus(clubNumber, accountNumber);
        String attendeeRole = "!Member";

        if (memberStatus != null) {
            if (memberStatus.getIsKick() != null && memberStatus.getIsKick() == 1) {
                throw new IllegalStateException("강퇴된 사용자");
            }
            attendeeRole = (memberStatus.getAttendeeRole() == 0) ? "HOST" : "MEMBER";
        }

        List<Attendee> attendees = clubRepository.getClubAttendeesByFestival(clubNumber);
        List<CustomerClubAttendeeDTO> list = new ArrayList<>();

        for (Attendee attendee : attendees) {
            list.add(CustomerClubAttendeeDTO.builder()
                    .attendeeRole(attendee.getAttendeeRole())
                    .accountNumber(attendee.getAccountNumber())
                    .nickname(attendee.getNickname())
                    .popularity(attendee.getPopularity())
                    .build());
        }

        return CustomerClubDetailDTO.builder()
                .clubNumber(club.getClubNumber())
                .clubName(club.getClubName())
                .meetingDate(createdTime.format(club.getMeetingDate()))
                .createdAt(formatter.format(club.getCreatedAt()))
                .festivalNumber(club.getFestivalNumber())
                .festivalName(club.getFestivalName())
                .contents(club.getContents())
                .purpose(club.getPurpose())
                .curCount(club.getCurCount())
                .maxCount(club.getMaxCount())
                .attendRole(attendeeRole)
                .customerClubAttendeeDTO(list)
                .build();
    }

    @Transactional
    public void addAttendee(int clubNumber, int accountNumber) {

        Club club = clubRepository.getClubDetailByFestival(clubNumber);
        if (club == null || club.getClubNumber() == 0) {
            throw new IllegalArgumentException("존재하지 않거나 종료된 모임입니다.");
        }

        if (club.getCurCount() >= club.getMaxCount()) {
            throw new IllegalStateException("정원이 가득 찼습니다.");
        }

        Attendee memberStatus = clubRepository.getAttendeeStatus(clubNumber, accountNumber);
        if (memberStatus != null) {
            if (memberStatus.getIsKick() == 1) {
                throw new IllegalStateException("강퇴된 모임에는 다시 참가할 수 없습니다.");
            }
            throw new IllegalStateException("이미 참가 중인 모임입니다.");
        }

        clubRepository.addAttendee(clubNumber, accountNumber);
    }


    @Transactional
    public void delAttendee(int clubNumber, int accountNumber) {
        Attendee memberStatus = clubRepository.getAttendeeStatus(clubNumber, accountNumber);
        if (memberStatus == null || Integer.valueOf(1).equals(memberStatus.getIsKick())) {
            throw new IllegalStateException("참여 중인 모임이 아닙니다.");
        }

        if (memberStatus.getAttendeeRole() == 1) {
            clubRepository.delAttendee(clubNumber, accountNumber);
            return;
        }

        List<Attendee> attendees = clubRepository.getClubAttendeesByFestival(clubNumber);

        Attendee nextHost = null;
        for (Attendee attendee : attendees) {
            if (attendee.getAccountNumber() != accountNumber) {
                nextHost = attendee;
                break;
            }
        }

        if (nextHost != null) {
            clubRepository.setAttendeeRole(clubNumber, nextHost.getAccountNumber(), 0);
            clubRepository.delAttendee(clubNumber, accountNumber);
        } else {
            clubRepository.delClub(clubNumber);
        }
    }

    @Transactional
    public void setHost(int clubNumber, int hostAccountNumber, int targetAccountNumber) {


        Club club = clubRepository.getClubDetailByFestival(clubNumber);
        if (club == null || club.getClubNumber() == 0) {
            throw new IllegalArgumentException("존재하지 않거나 종료된 모임입니다.");
        }

        Attendee host = clubRepository.getAttendeeStatus(clubNumber, hostAccountNumber);
        if (host == null || Integer.valueOf(1).equals(host.getIsKick()) || host.getAttendeeRole() != 0) {
            throw new IllegalStateException("방장만 권한을 위임할 수 있습니다.");
        }

        Attendee target = clubRepository.getAttendeeStatus(clubNumber, targetAccountNumber);
        if (target == null || Integer.valueOf(1).equals(target.getIsKick()) || target.getAttendeeRole() != 1) {
            throw new IllegalArgumentException("위임 대상이 정상 참여자가 아닙니다.");
        }

        clubRepository.setAttendeeRole(clubNumber, hostAccountNumber, 1);
        clubRepository.setAttendeeRole(clubNumber, targetAccountNumber, 0);
    }


    @Transactional
    public void kickAttendee(int clubNumber, int hostAccountNumber, int targetAccountNumber) {
        if (hostAccountNumber == targetAccountNumber) {
            throw new IllegalArgumentException("본인은 강퇴할 수 없습니다.");
        }

        Club club = clubRepository.getClubDetailByFestival(clubNumber);
        if (club == null || club.getClubNumber() == 0) {
            throw new IllegalArgumentException("존재하지 않거나 종료된 모임입니다.");
        }

        Attendee host = clubRepository.getAttendeeStatus(clubNumber, hostAccountNumber);
        if (host == null || Integer.valueOf(1).equals(host.getIsKick()) || host.getAttendeeRole() != 0) {
            throw new IllegalStateException("방장만 참여자를 강퇴할 수 있습니다.");
        }


        clubRepository.setKick(clubNumber, targetAccountNumber);
    }


    @Transactional
    public void addClub(CustomerClubRequestDTO dto, int accountNumber) {


        Club club = Club.builder()
                .festivalNumber(dto.getFestivalNumber())
                .clubName(dto.getClubName())
                .purpose(dto.getPurpose())
                .meetingDate(dto.getMeetingDate())
                .contents(dto.getContents())
                .maxCount(dto.getMaxCount())
                .build();

        clubRepository.addClub(club);
        clubRepository.addHostRole(accountNumber);
    }

    @Transactional
    public void setClub(int clubNumber, CustomerClubRequestDTO dto) {
        Club updateClub = Club.builder()
                .clubNumber(clubNumber)
                .clubName(dto.getClubName())
                .purpose(dto.getPurpose())
                .meetingDate(dto.getMeetingDate())
                .contents(dto.getContents())
                .maxCount(dto.getMaxCount())
                .build();

        clubRepository.setClub(updateClub);
    }

    @Transactional
    public void delClub(int clubNumber) {
        clubRepository.delClub(clubNumber);
    }

    @Transactional
    public void reviewMember(int clubNumber, int accountNumber, int reviewedAccountNumber, int point) {
//        // 1. 모임 존재 및 삭제(비공개) 여부 확인 (기존 ClubVO 단건 조회 메서드명 사용)
        Club club = clubRepository.getClubDetail(clubNumber);
//        if (club == null || club.getStatus() == 0) {
//            throw new IllegalArgumentException("존재하지 않거나 삭제된 모임입니다.");
//        }


        // 2. 종료 여부 확인 (모임일 + 1일이 지나야 종료)
        LocalDateTime endTime = club.getMeetingDate().toLocalDateTime().plusDays(1);
        if (LocalDateTime.now().isBefore(endTime)) {
            throw new IllegalStateException("모임 종료(모임일 + 1일) 이후에만 인기도를 평가할 수 있습니다.");
        }

        // 3. 같은 모임 참여 여부 검증
        int reviewerCount = clubRepository.getCountAttendee(clubNumber, accountNumber);
        int reviewedCount = clubRepository.getCountAttendee(clubNumber, reviewedAccountNumber);

        System.out.println("club=" + clubNumber
                + ", reviewer=" + accountNumber + "(" + reviewerCount + ")"
                + ", reviewed=" + reviewedAccountNumber + "(" + reviewedCount + ")");


        if (reviewerCount == 0 || reviewedCount == 0) {
            throw new IllegalStateException("같은 모임에 참여한 회원만 평가할 수 있습니다.");
        }

        if (customerPopularityRepository.existsByAccountNumberAndReviewedAccountNumber(accountNumber, reviewedAccountNumber)) {
            throw new IllegalStateException("이미 인기도를 평가한 회원입니다.");
        }


        // 4. 평가 이력 저장 (JPA)
        customerPopularityRepository.saveAndFlush(
                CustomerPopularity.builder()
                        .accountNumber(accountNumber)
                        .reviewedAccountNumber(reviewedAccountNumber)
                        .build()
        );

        // 5. 인기도 반영 (MyBatis)
        clubRepository.setPopularity(reviewedAccountNumber, point);
    }
}
