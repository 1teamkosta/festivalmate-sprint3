package kr.swdl.sprint2.user.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.user.dto.UserActivityDTO;
import kr.swdl.sprint2.user.dto.UserDTO;
import kr.swdl.sprint2.user.UserListQuery;
import kr.swdl.sprint2.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")

public class UserRestController {
    private final UserService userService;

    @GetMapping("/users")
    public ResponseEntity<PageInfo<UserDTO>> getUsers(@ModelAttribute UserListQuery query) {
        PageInfo<UserDTO> result = new PageInfo<>(userService.getUsers(query));
        return ResponseEntity.ok(result);
    }

    @GetMapping("/user/{accountNumber}/activities")
    public ResponseEntity<PageInfo<UserActivityDTO>> getUserActivities(
            @PathVariable("accountNumber") int accountNumber,
            @RequestParam(value = "page", required = false) Integer page) {
        PageInfo<UserActivityDTO> result = new PageInfo<>(userService.getUserActivities(accountNumber, page));
        return ResponseEntity.ok(result);
    }

    @PutMapping("/user/{accountNumber}")
    public void updateUserStatus(@PathVariable("accountNumber") int accountNumber,@RequestBody Map<String, Integer> requestBody) {
        userService.setUserStatus(accountNumber, requestBody.get("status"));
    }

    @PutMapping("/users/status")
    public void setUsersStatus(@RequestBody Map<String, Object> requestBody) {
        List<Integer> accountNumbers = (List<Integer>) requestBody.get("accountNumbers");
        int status = (Integer) requestBody.get("status");
        userService.setUsersStatus(accountNumbers, status);
    }




}




