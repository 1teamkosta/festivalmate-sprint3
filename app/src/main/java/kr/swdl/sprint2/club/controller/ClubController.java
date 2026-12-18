package kr.swdl.sprint2.club.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.ClubDTO;
import kr.swdl.sprint2.club.dto.ClubDetailDTO;
import kr.swdl.sprint2.club.service.ClubService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/admin")
@RequiredArgsConstructor

public class ClubController {
    private final ClubService clubService;

    @GetMapping("/clubDetailView/{clubNumber}")
    public String getClubDetail(@PathVariable("clubNumber") int clubNumber, Model model) {
        ClubDetailDTO club = clubService.getClubDetail(clubNumber);
        model.addAttribute("club", club);
        model.addAttribute("clubAttendee", club.getClubAttendeeDTO());
        return "club/clubDetail";
    }

    @GetMapping("/clubsView")
    public String getClubs(Model model) {
        PageInfo<ClubDTO> result = new PageInfo<>(clubService.getClubs(ClubListQuery.builder().build()));
        model.addAttribute("clubs", result.getList());
        model.addAttribute("totalCount", result.getTotal());
        model.addAttribute("totalPages", result.getPages());
        model.addAttribute("currentPage", result.getPageNum());
        return "club/clubs";
    }




}
