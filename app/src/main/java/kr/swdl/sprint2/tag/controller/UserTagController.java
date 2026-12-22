package kr.swdl.sprint2.tag.controller;

import kr.swdl.sprint2.tag.dto.UserTagDTO;
import kr.swdl.sprint2.tag.service.UserTagService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
public class UserTagController {
    private final UserTagService userTagService;

    @GetMapping("/selectTag")
    public List<UserTagDTO> getTags(){
        return userTagService.getTags();
    }

}
