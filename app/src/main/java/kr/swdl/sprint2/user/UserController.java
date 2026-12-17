package kr.swdl.sprint2.user;

import com.github.pagehelper.PageInfo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;


@Controller
@RequestMapping("/admin")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping("/usersView")
    public String usersView(Model model) {
        PageInfo<UserDTO> result = new PageInfo<>(userService.getUsers(UserListQuery.builder().build()));
        //model.addAttribute("users", userService.getUsers(UserListQuery.builder().build()));
        model.addAttribute("users", result.getList());
        model.addAttribute("totalCount", result.getTotal());
        model.addAttribute("totalPages", result.getPages());
        model.addAttribute("currentPage", result.getPageNum());
        return "/users/users";
    }

    @GetMapping("/userDetailView/{accountNumber}")
    public String userDetailView(@PathVariable("accountNumber") int accountNumber, Model model) {
        model.addAttribute("user", userService.getUserDetail(accountNumber ));
        return "users/userDetail";
    }

    }


