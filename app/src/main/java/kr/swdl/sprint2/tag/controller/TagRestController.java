package kr.swdl.sprint2.tag.controller;

import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.tag.dto.TagDTO;
import kr.swdl.sprint2.tag.dto.TagDetailDTO;
import kr.swdl.sprint2.tag.TagListQuery;
import kr.swdl.sprint2.tag.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class TagRestController {
    private final TagService service;

    @GetMapping("/tags")
    public PageInfo<TagDTO> getTags(@ModelAttribute TagListQuery request) {
        return new PageInfo<>(service.getTags(request));
    }

    @GetMapping("/tag/{tagNumber}")
    public TagDetailDTO getTagDetail(@PathVariable("tagNumber")  int tagNumber) {
        return service.getTagDetail(tagNumber);
    }

    @PostMapping("/tag")
    public void addTag(@RequestBody TagDetailDTO request) {
        service.addTag(request);
    }

    @PutMapping("/tag")
    public void setTag(@RequestBody TagDetailDTO request) {
        service.setTag(request);
    }
}
