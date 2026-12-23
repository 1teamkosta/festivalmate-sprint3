package kr.swdl.sprint2.club.repository;

import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.vo.Attendee;
import kr.swdl.sprint2.club.vo.Club;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ClubRepository {
    List<Club> getClubs(@Param("query") ClubListQuery query);

    Club getClubDetail(int clubNumber);

    List<Attendee> getClubUser(int clubNumber);

    void setClubStatus(int clubNumber, int status);

    void setClubsStatus(List<Integer> clubNumbers, int status);

    List<Club> getMyClubs(
            @Param("accountNumber") int accountNumber,
            @Param("purpose") String purpose,
            @Param("query") ClubListQuery query
    );
    List<Club> getClubsByFestival(
            @Param("festivalNumber") int festivalNumber,
            @Param("purpose") String purpose,
            @Param("query") ClubListQuery query
    );
    int addClub(Club club);

    int setClub(Club club);

    int addHostRole(@Param("accountNumber") int accountNumber);

    Club getClubDetailByFestival(@Param("clubNumber") int clubNumber);

    List<Attendee> getClubAttendeesByFestival(@Param("clubNumber") int clubNumber);

    Attendee getAttendeeStatus(
            @Param("clubNumber") int clubNumber,
            @Param("accountNumber") int accountNumber
    );

    int addAttendee(
            @Param("clubNumber") int clubNumber,
            @Param("accountNumber") int accountNumber
    );


    int delAttendee(
            @Param("clubNumber") int clubNumber,
            @Param("accountNumber") int accountNumber
    );

    int setAttendeeRole(
            @Param("clubNumber") int clubNumber,
            @Param("accountNumber") int accountNumber,
            @Param("attendeeRole") int attendeeRole
    );

    int delClub(@Param("clubNumber") int clubNumber);

    int setKick(@Param("clubNumber") int clubNumber,
                     @Param("accountNumber") int accountNumber);
    int getCountAttendee(@Param("clubNumber") int clubNumber,
                         @Param("accountNumber") int accountNumber);
    int setPopularity(@Param("accountNumber") int accountNumber,
                         @Param("point") int point);


}








