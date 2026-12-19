
package com.rishabh.lovediary.diary;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rishabh.lovediary.diary.DiaryPhoto;
import com.rishabh.lovediary.entity.User;

public interface DiaryPhotoRepository
                extends JpaRepository<DiaryPhoto, Long> {

        List<DiaryPhoto> findAllByDiaryEntryIdOrderByUploadedAtDesc(
                        Long diaryEntryId);

        Optional<DiaryPhoto> findByIdAndDiaryEntryId(
                        Long photoId,
                        Long diaryEntryId);

        Optional<DiaryPhoto> findByIdAndDiaryEntryUserId(
                        Long photoId,
                        Long userId);

}
