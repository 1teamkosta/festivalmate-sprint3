package kr.swdl.sprint2.user.service;

import kr.swdl.sprint2.tag.repository.TagRepository;
import kr.swdl.sprint2.user.dto.MyFestivalDTO;
import kr.swdl.sprint2.user.dto.MyPageDTO;
import kr.swdl.sprint2.user.dto.MyTagDTO;
import kr.swdl.sprint2.user.repository.UserRepository;
import kr.swdl.sprint2.user.vo.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MyPageService {
    private final UserRepository userRepository;
    private final TagRepository tagRepository;

    @Transactional
    public MyPageDTO getMyPage(int accountNumber) {
        MyPageDTO dto = new MyPageDTO();

        User user = userRepository.getUser(accountNumber);
        dto.setAccountNumber(accountNumber);
        dto.setNickname(user.getNickname());
        dto.setPopularity(user.getPopularity());
        dto.setProfileImage(user.getProfileImage());

        List<MyTagDTO> myTags = new ArrayList<>();
        tagRepository.getMyTags(accountNumber).forEach(tag -> {
            myTags.add(MyTagDTO.builder().tagNumber(tag.getTagNumber())
                    .tagName(tag.getTagName()).color(tag.getColor()).build());
        });
        dto.setMyTags(myTags);


        List<MyFestivalDTO> festivalsDTO = new ArrayList<>();
        userRepository.getMyLikeFestivals(accountNumber).forEach(f -> {
            festivalsDTO.add(MyFestivalDTO.builder().festivalNumber(f.getFestivalNumber())
                    .festivalName(f.getFestivalName()).startDate(f.getStartDate())
                    .endDate(f.getEndDate()).address(f.getAddress())
                    .imageUrl(f.getImageUrl())
                    .tagName(f.getMainTag())
                    .color(f.getColor()).build());

        });
        dto.setLikeFestivals(festivalsDTO);

        List<MyFestivalDTO> reviewFestivalsDTO = new ArrayList<>();
        userRepository.getMyReviewFestivals(accountNumber).forEach(f -> {
            reviewFestivalsDTO.add(MyFestivalDTO.builder().festivalNumber(f.getFestivalNumber())
                    .festivalName(f.getFestivalName()).startDate(f.getStartDate())
                    .endDate(f.getEndDate()).address(f.getAddress())
                    .imageUrl(f.getImageUrl())
                    .tagName(f.getMainTag())
                    .color(f.getColor()).build());
        });
        dto.setReviewFestivals(reviewFestivalsDTO);

        return dto;
    }

    @Transactional
    public void setUserNickname(int accountNumber, String newNickname) {
        userRepository.setUserNickname(newNickname,  accountNumber);
    }

    @Transactional
    public void setUserChoiceTags(int accountNumber, List<Integer> tagNumbers) {
        userRepository.deleteUserChoiceTags(accountNumber);
        if (!tagNumbers.isEmpty()) {
            userRepository.addUserChoiceTags(tagNumbers, accountNumber);
        }
    }

    @Transactional
    public void setUserProfileImage(String newProfileImage, int accountNumber) {
        userRepository.setUserProfileImage(newProfileImage, accountNumber);
    }
}
