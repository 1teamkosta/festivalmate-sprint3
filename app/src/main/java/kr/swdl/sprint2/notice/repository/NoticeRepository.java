package kr.swdl.sprint2.notice.repository;

import kr.swdl.sprint2.notice.vo.Notice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NoticeRepository extends JpaRepository<Notice, Integer> {
    Page<Notice> findByTitleContaining(String title, Pageable pageable);
}
