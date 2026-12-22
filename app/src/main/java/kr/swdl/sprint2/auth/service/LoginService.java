package kr.swdl.sprint2.auth.service;

import kr.swdl.sprint2.auth.repository.LoginRepository;
import kr.swdl.sprint2.auth.UserJoinDTO;
import kr.swdl.sprint2.user.vo.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoginService {
    private final LoginRepository repository;
    private final BCryptPasswordEncoder encoder;

    public void addUser(UserJoinDTO dto) {
        repository.addUser(User.builder().accountRole(dto.getAccountRole()).id(dto.getId())
                .password(encoder.encode(dto.getPassword())).email(dto.getEmail()).nickname(dto.getNickname()).build());
    }
}
