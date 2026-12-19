
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BackupDiaryEntry {

    private String title;
    private String content;
    private Moods mood;
    private boolean favourite;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<BackupPhoto> photos;


}
