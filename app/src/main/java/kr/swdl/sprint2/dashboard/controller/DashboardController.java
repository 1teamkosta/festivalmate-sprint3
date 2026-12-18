package kr.swdl.sprint2.dashboard.controller;

import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.dashboard.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.Map;

@Controller
@RequiredArgsConstructor
@RequestMapping("/admin")
public class DashboardController {
    private final DashboardService dashboardService;

    @GetMapping("/dashboardView")
    public String getDashBoard(Model model) {
        Map<String, Object> dashboard = dashboardService.getDashboard();
        model.addAttribute("countByFestival", dashboard.get("countByFestival"));
        model.addAttribute("festivalReviewCount", dashboard.get("festivalReviewCount"));
        model.addAttribute("attendeeCount", dashboard.get("attendeeCount"));
        model.addAttribute("getRecentFestival", dashboard.get("getRecentFestival"));
        model.addAttribute("getGenreTagDistribution", dashboard.get("getGenreTagDistribution"));
        model.addAttribute("countByTag", dashboard.get("countByTag"));
        model.addAttribute("countByFestivalReview", dashboard.get("countByFestivalReview"));
        model.addAttribute("countByAttendee", dashboard.get("countByAttendee"));
        model.addAttribute("likedFestivalCount", dashboard.get("likedFestivalCount"));
        model.addAttribute("top5ByPopularity", dashboard.get("top5ByPopularity"));
        model.addAttribute("bottom5ByPopularity", dashboard.get("bottom5ByPopularity"));
        

        return "index";
    }

    @GetMapping("/dashboard")
    @ResponseBody
    public Map<String, Object> getDashboardData(   @AuthenticationPrincipal UserLoginDetail user) {

        Map<String, Object> data = dashboardService.getDashboard();
        data.put("nickname", user.getNickname());

        return data;
    }
}
