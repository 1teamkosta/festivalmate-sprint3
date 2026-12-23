package kr.swdl.sprint2.auth.service;

import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.auth.repository.LoginRepository;
import kr.swdl.sprint2.user.vo.User;
import kr.swdl.sprint2.util.properties.AccountRole;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GoogleOAuth2UserService extends DefaultOAuth2UserService {
    private final LoginRepository loginRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final AccountRole accountRole;

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        Map<String, Object> map=super.loadUser(userRequest).getAttributes();
        String email = (String)map.get("email");
        String name=(String)map.get("name");

        User user = loginRepository.getUserByEmail(email);
        if(user==null) {
            loginRepository.addUser(User.builder()
                    .id(email)
                    .password(passwordEncoder.encode(UUID.randomUUID().toString()))
                    .email(email)
                    .nickname("user")
                    .accountRole(accountRole.user().code())
                    .build());

            user = loginRepository.getUserByEmail(email);
        }
        return new UserLoginDetail(user, accountRole);
    }
}
