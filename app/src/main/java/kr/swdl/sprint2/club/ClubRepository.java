package kr.swdl.sprint2.club;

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


}


