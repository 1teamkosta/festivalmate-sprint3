package kr.swdl.sprint2.user.vo;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(
        name = "Popularity",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_popularity_account_reviewed",
                        columnNames = {"accountNumber", "reviewedAccounNumber"}
                )
        }
)

public class CustomerPopularity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    @Column(nullable = false)
    private int popularityNumber;
    @Column(nullable = false)
    private int reviewedAccountNumber;
    @Column(nullable = false)
    private int accountNumber;
}