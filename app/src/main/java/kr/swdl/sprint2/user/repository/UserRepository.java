package kr.swdl.sprint2.user.repository;

import kr.swdl.sprint2.festival.vo.Festival;
import kr.swdl.sprint2.user.UserListQuery;
import kr.swdl.sprint2.user.vo.User;
import kr.swdl.sprint2.user.vo.UserActivity;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface UserRepository  {
    List<User> getUsers (@Param("query") UserListQuery query);
    List<User> getUsersByStatus(int status);
    List<UserActivity> getClubByUser(int accountNumber);
    User getUser(int accountNumber);
    void setUserStatus(@Param("accountNumber") int accountNumber, @Param("status") int status);
    void setUsersStatus(@Param("accountNumbers") List<Integer> accountNumbers, @Param("status") int status);
    List<Festival> getMyLikeFestivals(@Param("accountNumber") int accountNumber);
    List<Festival> getMyReviewFestivals(@Param("accountNumber") int accountNumber);
    void setUserNickname(@Param("newNickname")  String newNickname, @Param("accountNumber") int accountNumber);
    void addUserChoiceTags(@Param("tagNumbers") List<Integer> tagNumbers, @Param("accountNumber") int accountNumber);
    void deleteUserChoiceTags(@Param("accountNumber") int accountNumber);
    void setUserProfileImage(@Param("profileImage") String profileImage, @Param("accountNumber") int accountNumber);
}
