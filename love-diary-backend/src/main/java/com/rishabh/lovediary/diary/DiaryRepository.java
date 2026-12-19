package com.rishabh.lovediary.diary;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.rishabh.lovediary.diary.DiaryEntry;
import com.rishabh.lovediary.diary.Moods;

public interface DiaryRepository
        extends JpaRepository<DiaryEntry, Long> {

    List<DiaryEntry> findAllByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<DiaryEntry> findByIdAndUserId(
            Long id,
            Long userId);

    long countByUserId(Long userId);

    List<DiaryEntry> findAllByUserIdAndFavouriteTrue(
            Long userId);

    List<DiaryEntry> findAllByUserIdAndFavouriteTrueOrderByCreatedAtDesc(
            Long userId);

    List<DiaryEntry> findAllByUserIdAndMoodOrderByCreatedAtDesc(
            Long userId,
            Moods mood);

    @Query("""
                SELECT d
                FROM DiaryEntry d
                WHERE d.user.id = :userId
                AND (
                    LOWER(d.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
                    OR
                    LOWER(d.content) LIKE LOWER(CONCAT('%', :keyword, '%'))
                )
                ORDER BY d.createdAt DESC
            """)
    List<DiaryEntry> searchDiaries(
            @Param("userId") Long userId,
            @Param("keyword") String keyword);

    long countByUserIdAndFavouriteTrue(Long userId);

    long countByUserIdAndMood(Long userId, Moods mood);

    Optional<DiaryEntry> findFirstByUserIdOrderByCreatedAtAsc(Long userId);

    Optional<DiaryEntry> findFirstByUserIdOrderByCreatedAtDesc(Long userId);

}