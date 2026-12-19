
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DiaryStatsResponse {

    private Long totalEntries;
    private Long totalFavourites;
    private Map<Moods, Long> moodStats;
    private LocalDateTime firstEntryDate;
    private LocalDateTime latestEntryDate;

        
}
