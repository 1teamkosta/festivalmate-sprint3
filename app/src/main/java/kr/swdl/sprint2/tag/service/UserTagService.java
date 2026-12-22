package kr.swdl.sprint2.tag.service;

import kr.swdl.sprint2.tag.TagListQuery;
import kr.swdl.sprint2.tag.dto.UserTagDTO;
import kr.swdl.sprint2.tag.repository.TagRepository;
import kr.swdl.sprint2.tag.vo.Tag;
import kr.swdl.sprint2.util.pagination.Pagination;
import kr.swdl.sprint2.util.properties.PageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserTagService {
    private final TagRepository repo;
    private final PageProperties pageProperties;

    public List<UserTagDTO> getTags(){
        List<UserTagDTO> list = new ArrayList<>();

        TagListQuery query = TagListQuery.builder()
                .filterByStatus(1)
                .build();

        List<Tag> tags = repo.getTags(query);

        tags.forEach(tag -> {
            list.add(UserTagDTO.builder()
                    .tagNumber(tag.getTagNumber()).tagName(tag.getTagName())
                    .color(tag.getColor()).build());
        });

        return list;
    }

}
