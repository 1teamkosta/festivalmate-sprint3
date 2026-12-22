package kr.swdl.sprint2.auth.service;

import kr.swdl.sprint2.auth.repository.LoginRepository;
import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.util.properties.AccountRole;
import kr.swdl.sprint2.user.vo.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserLoginService implements UserDetailsService {
    private final LoginRepository repository;
    private final AccountRole accountRole;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = repository.getUserById(username);
        if(user == null)
            throw new UsernameNotFoundException("존재하지 않는 아이디입니다.");

        return new UserLoginDetail(user,  accountRole);
    }
}
