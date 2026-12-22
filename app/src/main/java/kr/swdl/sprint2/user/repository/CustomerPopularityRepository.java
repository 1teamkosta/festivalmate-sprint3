package kr.swdl.sprint2.user.repository;

import kr.swdl.sprint2.user.vo.CustomerPopularity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerPopularityRepository extends JpaRepository<CustomerPopularity, Integer> {
    boolean existsByAccountNumberAndReviewedAccountNumber(int accountNumber, int reviewedAccountNumber);
}

