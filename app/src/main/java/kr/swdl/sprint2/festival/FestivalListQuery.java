package kr.swdl.sprint2.festival;

import kr.swdl.sprint2.util.ListQuery;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.util.List;

@SuperBuilder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FestivalListQuery extends ListQuery {
    private Integer filterByStatus;
    private Integer filterByProgressStatus;
    private List<Integer> tagId;
}
