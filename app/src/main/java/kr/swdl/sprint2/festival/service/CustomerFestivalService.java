package kr.swdl.sprint2.festival.service;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageInfo;
import kr.swdl.sprint2.festival.FestivalListQuery;
import kr.swdl.sprint2.festival.dto.*;
import kr.swdl.sprint2.festival.repository.FestivalsRepository;
import kr.swdl.sprint2.festival.vo.Festival;
import kr.swdl.sprint2.festival.vo.FestivalTag;
import kr.swdl.sprint2.festival.vo.Tag;
import kr.swdl.sprint2.util.DateFormatConvert;
import kr.swdl.sprint2.util.pagination.Pagination;
import kr.swdl.sprint2.util.properties.PageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerFestivalService {
    private final FestivalsRepository festivalsRepository;
    private final PageProperties pageProperties;

    public List<CustomerFestivalDTO> getFestivals(FestivalListQuery festivalListQuery){
        List<CustomerFestivalDTO> list = new ArrayList<>();

        if (festivalListQuery.getPage() == null )
            festivalListQuery.setPage(1);

        festivalListQuery.setSortDirection("ASC".equals(festivalListQuery.getSortDirection()) ? "ASC" : "DESC");

        switch (festivalListQuery.getSortType() == null ? "" :  festivalListQuery.getSortType()) {
            case "startDate":
                festivalListQuery.setSortType("start_date");
                break;
            default:
                festivalListQuery.setSortType("festival_number");
                break;
        }

        List<Festival> festivals = Pagination.execute(
                festivalListQuery.getPage(),
                pageProperties.pageSize(),
                festivalListQuery.getSortType(),
                festivalListQuery.getSortDirection(),
                () -> festivalsRepository.getFestivals(festivalListQuery)
        );

        PageInfo<Festival> pageInfo = new PageInfo<>(festivals);

        for (Festival festival : festivals){
            list.add(CustomerFestivalDTO.builder()
                    .festivalNumber(festival.getFestivalNumber())
                    .mainTag(festival.getMainTag())
                    .color(festival.getColor())
                    .festivalName(festival.getFestivalName())
                    .startDate(DateFormatConvert.format(festival.getStartDate()))
                    .endDate(DateFormatConvert.format(festival.getEndDate()))
                    .address(festival.getAddress())
                    .imageUrl(festival.getImageUrl())
                    .build());
        }
        Page<CustomerFestivalDTO> result = new Page<>(
                pageInfo.getPageNum(),
                pageInfo.getPageSize()
        );
        result.setTotal(pageInfo.getTotal());
        result.addAll(list);
        return result;
    }

    public CustomerFestivalDetailDTO getFestival(int festivalNumber, Integer accountNumber){
        Festival festival = festivalsRepository.getFestival(festivalNumber);
        Integer festivalLike = 0;
        Integer festivalReview = 2;
        if (festival == null){
            return null;
        }
        FestivalTag mainTag = festivalsRepository.getMainTag(festivalNumber);
        List<FestivalTagDTO> addTags = festivalsRepository.getAddTag(festivalNumber).stream()
                .map(tag -> FestivalTagDTO.builder()
                        .tagName(tag.getTagName())
                        .color(tag.getColor())
                        .build())
                .toList();
        if (accountNumber != null){
            festivalLike = (festivalsRepository.getFestivalLike(festivalNumber, accountNumber) != null) ? 1 : 0;
            festivalReview = festivalsRepository.getFestivalReview(festivalNumber, accountNumber);
        }


        return CustomerFestivalDetailDTO.builder()
                .festivalNumber(festivalNumber)
                .mainTag(mainTag.getTagName())
                .color(mainTag.getColor())
                .festivalName(festival.getFestivalName())
                .startDate(festival.getStartDate())
                .endDate(festival.getEndDate())
                .progressStatus(festival.getProgressStatus())
                .address(festival.getAddress())
                .contents(festival.getContents())
                .imageUrl(festival.getImageUrl())
                .addTag(addTags)
                .festivalLike(festivalLike)
                .festivalreview(festivalReview)
                .build();
    }
    public void addFestivalLikes(int festivalNumber,int accountNumber){
        festivalsRepository.addFestivalLikes(festivalNumber,accountNumber);
    }
    public void delFestivalLikes(int festivalNumber,int accountNumber){
        festivalsRepository.delFestivalLikes(festivalNumber,accountNumber);
    }
    public void addFestivalReviews(int review, int festivalNumber, int accountNumber){
        festivalsRepository.addFestivalReview(review,festivalNumber,accountNumber);
    }
    public void delFestivalReviews(int festivalNumber, int accountNumber){
        festivalsRepository.delFestivalReview(festivalNumber,accountNumber);
    }
    public List<TagDTO> getTags(){
        List<Tag> tags = festivalsRepository.getTags();
        List<TagDTO> list = new ArrayList<>();
        for (Tag tag:tags){
            list.add(TagDTO.builder().tagNumber(tag.getTagNumber())
                    .tagName(tag.getTagName())
                    .color(tag.getColor())
                    .build());
        }

        return list;
    }
}
