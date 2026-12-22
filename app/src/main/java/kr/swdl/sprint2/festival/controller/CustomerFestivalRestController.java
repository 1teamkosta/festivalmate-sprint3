package kr.swdl.sprint2.festival.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.festival.FestivalListQuery;
import kr.swdl.sprint2.festival.dto.CustomerFestivalDTO;
import kr.swdl.sprint2.festival.dto.CustomerFestivalDetailDTO;
import kr.swdl.sprint2.festival.dto.TagDTO;
import kr.swdl.sprint2.festival.service.CustomerFestivalService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/")
@RequiredArgsConstructor
public class CustomerFestivalRestController {
    private final CustomerFestivalService customerFestivalService;

    @GetMapping("festivals")
    public ResponseEntity<PageInfo<CustomerFestivalDTO>> getFestivals(@ModelAttribute FestivalListQuery festivalListQuery){
        PageInfo<CustomerFestivalDTO> festivals = new PageInfo<>(customerFestivalService.getFestivals(festivalListQuery));
        return ResponseEntity.ok(festivals);
    }
    @GetMapping("festival/{festivalNumber}")
    public ResponseEntity<CustomerFestivalDetailDTO> getFestivalDetail(@PathVariable("festivalNumber") int festivalNumber,@AuthenticationPrincipal UserLoginDetail userLoginDetail){
        Integer accountNumber = (userLoginDetail != null) ? userLoginDetail.getAccountNumber() : null;
        return ResponseEntity.ok(customerFestivalService.getFestival(festivalNumber,accountNumber));
    }
    @PostMapping("user/festival/{festivalNumber}/like")
    public ResponseEntity<Void> addFestivalLike(@PathVariable("festivalNumber") int festivalNumber ,@AuthenticationPrincipal UserLoginDetail userLoginDetail){
        int accountNumber = userLoginDetail.getAccountNumber();
        customerFestivalService.addFestivalLikes(festivalNumber,accountNumber);
        log.info("축제 찜 추가");
        return ResponseEntity.ok().build();
    }
    @DeleteMapping("user/festival/{festivalNumber}/like")
    public ResponseEntity<Void> delFestivalLike(@PathVariable("festivalNumber") int festivalNumber, @AuthenticationPrincipal UserLoginDetail userLoginDetail) {
            int accountNumber = userLoginDetail.getAccountNumber();
            customerFestivalService.delFestivalLikes(festivalNumber, accountNumber);
            log.info("축제 찜 삭제");
            return ResponseEntity.ok().build();
    }
    @PostMapping("user/festival/{festivalNumber}/review")
    public ResponseEntity<Void> addFestivalReviews(@PathVariable("festivalNumber") int festivalNumber, @RequestParam("review") int review, @AuthenticationPrincipal UserLoginDetail userDetail) {
        int accountNumber = userDetail.getAccountNumber();
        customerFestivalService.addFestivalReviews(review,festivalNumber, accountNumber);
        return ResponseEntity.ok().build();
    }
    @DeleteMapping("user/festival/{festivalNumber}/review")
    public ResponseEntity<Void> delFestivalReviews(@PathVariable("festivalNumber") int festivalNumber, @AuthenticationPrincipal UserLoginDetail userDetail) {

        int accountNumber = userDetail.getAccountNumber();
        customerFestivalService.delFestivalLikes(festivalNumber, accountNumber);
        return ResponseEntity.ok().build();
    }
    @GetMapping("/festivalsFilter")
    public ResponseEntity<List<TagDTO>> getTags(){
        List<TagDTO> list = customerFestivalService.getTags();
        return ResponseEntity.ok(list);
    }
}
