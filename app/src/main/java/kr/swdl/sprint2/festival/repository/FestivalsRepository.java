package kr.swdl.sprint2.festival.repository;

import kr.swdl.sprint2.festival.FestivalListQuery;
import kr.swdl.sprint2.festival.vo.AddTag;
import kr.swdl.sprint2.festival.vo.Festival;
import kr.swdl.sprint2.festival.vo.FestivalTag;
import kr.swdl.sprint2.festival.vo.Tag;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface FestivalsRepository {
    List<Festival> getFestivals(@Param("query") FestivalListQuery festivalListQuery);
    Festival getFestival(int festivalNumber);
    FestivalTag getMainTag(int festivalNumber);
    int countByFestivalLikes(int festivalNumber);
    List<FestivalTag> getAddTag(int festivalNumber);
    int countByFestivalReview(@Param("festivalNumber")int festivalNumber, @Param("review")int review);
    void setFestivalStatus(int festivalNumber);
    void setFestivalsStatus(@Param("status")Integer status,@Param("festivalNumbers")List<Integer> festivalNumbers);
    void setFestival(Festival festival);
    void addFestival(Festival festival);
    int getAddFestivalNumber();
    void addAddTag(AddTag addtag);
    void setTagFestivalCount(@Param("festivalNumber") int festivalNumber,@Param("isIncrease") boolean isIncrease);
    void delAddTags(int festivalNumber);
    List<Integer> getFestivalNumbers();
    void addFestivalLikes(@Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    void delFestivalLikes(@Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    void addFestivalReview(@Param("review") int review, @Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    void delFestivalReview(@Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    Integer getFestivalLike(@Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    Integer getFestivalReview(@Param("festivalNumber") int festivalNumber,@Param("accountNumber") int accountNumber);
    List<Tag> getTags();
}
