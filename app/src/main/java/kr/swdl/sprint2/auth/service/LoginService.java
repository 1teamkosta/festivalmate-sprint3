package kr.swdl.sprint2.auth.service;

import kr.swdl.sprint2.auth.repository.LoginRepository;
import kr.swdl.sprint2.auth.UserJoinDTO;
import kr.swdl.sprint2.user.vo.User;
import kr.swdl.sprint2.util.properties.AccountRole;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoginService {
    private final LoginRepository repository;
    private final BCryptPasswordEncoder encoder;
    private final AccountRole accountRole;

    public void addUser(UserJoinDTO dto) {
        if(repository.getUserById(dto.getId()) != null)
            throw new IllegalStateException("이미 사용 중인 아이디입니다.");

        repository.addUser(User.builder().accountRole(accountRole.user().code()).id(dto.getId())
                .password(encoder.encode(dto.getPassword())).email(dto.getEmail()).nickname(dto.getNickname()).build());
    }
}
