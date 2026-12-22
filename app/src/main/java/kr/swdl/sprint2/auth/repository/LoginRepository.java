package kr.swdl.sprint2.auth.repository;

import kr.swdl.sprint2.user.vo.User;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface LoginRepository {
    User getUserById(String id);
    void addUser(User user);
    User getUserByEmail(String email);
}
