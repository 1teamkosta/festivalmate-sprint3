package kr.swdl.sprint2.auth.controller;

import kr.swdl.sprint2.auth.UserJoinDTO;
import kr.swdl.sprint2.auth.service.LoginService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthRestController {
    private final LoginService loginService;

    @PutMapping("/signup")
    public ResponseEntity<?> addUser(@RequestBody UserJoinDTO userDTO) {
        try {
            loginService.addUser(userDTO);
            return ResponseEntity.ok().build();
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }
}
