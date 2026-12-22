package kr.swdl.sprint2.user.controller;

import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.user.dto.MyPageDTO;
import kr.swdl.sprint2.user.service.MyPageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
public class MyPageRestController {
    private final MyPageService myPageService;

    @GetMapping("/mypage")
    public ResponseEntity<MyPageDTO> getMyPage(@AuthenticationPrincipal UserLoginDetail user){
        MyPageDTO result = myPageService.getMyPage(user.getAccountNumber());
        return ResponseEntity.ok(result);
    }

    @PutMapping("/mypage/nickname")
    public void setUserNickName(@RequestBody Map<String, String> nickname, @AuthenticationPrincipal UserLoginDetail user){
        myPageService.setUserNickname(user.getAccountNumber(), nickname.get("nickname"));
    }
    @PutMapping("/mypage/selectTag")
    public void setUserChoiceTags(@AuthenticationPrincipal UserLoginDetail user, @RequestBody List<Integer> tag){
        myPageService.setUserChoiceTags(user.getAccountNumber(), tag);
    }

    @PutMapping("/mypage/profile")
    public void setUserProfileImage(@AuthenticationPrincipal UserLoginDetail user, @RequestBody Map<String, String> profilerImage){
        myPageService.setUserProfileImage(profilerImage.get("profileImg"),user.getAccountNumber());
    }



}
