package kr.swdl.sprint2.auth.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LoginController {
    @GetMapping("/")
    public String index(){
        return "login";
    }

    @GetMapping("/loginView")
    public String loginView(){
        return "login";
    }
}
