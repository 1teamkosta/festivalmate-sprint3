package kr.swdl.sprint2.club.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.club.ClubListQuery;
import kr.swdl.sprint2.club.dto.ClubDTO;
import kr.swdl.sprint2.club.service.ClubService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class ClubRestController {
    private final ClubService clubService;

    @GetMapping("/clubs")
    public ResponseEntity<PageInfo<ClubDTO>> getClubs(@ModelAttribute ClubListQuery query) {
        PageInfo<ClubDTO> result = new PageInfo<>(clubService.getClubs(query));
        return ResponseEntity.ok(result);
    }

    @PutMapping("/club/{clubNumber}")
    public ResponseEntity<Void> setClubState(@PathVariable int clubNumber, @RequestParam int state) {
        clubService.setClubStatus(clubNumber, state);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/clubs/state")
    public ResponseEntity<Void> setClubsState(@RequestParam List<Integer> clubNumbers, @RequestParam int state) {
        clubService.setClubsStatus(clubNumbers, state);
        return ResponseEntity.ok().build();
    }

}
