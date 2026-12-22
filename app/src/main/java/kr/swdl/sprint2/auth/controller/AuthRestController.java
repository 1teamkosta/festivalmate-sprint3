package kr.swdl.sprint2.auth.controller;

import kr.swdl.sprint2.auth.UserJoinDTO;
import kr.swdl.sprint2.auth.service.LoginService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthRestController {
    private final LoginService loginService;

    @PutMapping("/signup")
    public void addUser(@RequestBody UserJoinDTO userDTO) {
        loginService.addUser(userDTO);
    }
}
