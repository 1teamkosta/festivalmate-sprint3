package kr.swdl.sprint2.tag.repository;

import kr.swdl.sprint2.tag.TagListQuery;
import kr.swdl.sprint2.tag.vo.Tag;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface TagRepository {
    int countTags(@Param("tagType")Integer tagType);
    List<Tag> getTags(@Param("query") TagListQuery query);
    Tag getTagDetail(@Param("tagNumber") int tagNumber);
    List<Tag> getMyTags(@Param("accountNumber") int accountNumber);
    void addTag(@Param("tag") Tag tag);
    void setTag(@Param("tag") Tag tag);
}
