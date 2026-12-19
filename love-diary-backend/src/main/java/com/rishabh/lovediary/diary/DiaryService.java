package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;
import java.util.EnumMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rishabh.lovediary.common.exception.ResourceNotFoundException;
import com.rishabh.lovediary.entity.User;
import com.rishabh.lovediary.repository.UserRepository;
import org.springframework.util.StringUtils;

@Service
public class DiaryService {

        private final DiaryRepository diaryRepository;
        private final UserRepository userRepository;

        public DiaryService(
                        DiaryRepository diaryRepository,
                        UserRepository userRepository) {

                this.diaryRepository = diaryRepository;
                this.userRepository = userRepository;
        }

        private User getAuthenticatedUser(
                        Authentication authentication) {

                String email = authentication.getName()
                                .trim()
                                .toLowerCase(Locale.ROOT);

                return userRepository.findByEmail(email)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "Authenticated user not found"));
        }

        // CREATE DIARY
        @Transactional
        public DiaryResponse createDiary(
                        DiaryRequest request,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                DiaryEntry entry = new DiaryEntry();

                entry.setTitle(request.getTitle().trim());
                entry.setContent(request.getContent().trim());
                entry.setMood(request.getMood());
                entry.setFavourite(request.isFavourite());

                entry.setUser(user);

                DiaryEntry savedEntry = diaryRepository.save(entry);

                return new DiaryResponse(savedEntry);
        }

        // GET ALL DIARIES
        @Transactional(readOnly = true)
        public List<DiaryResponse> getAllDiaries(
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                List<DiaryEntry> entries = diaryRepository
                                .findAllByUserIdOrderByCreatedAtDesc(
                                                user.getId());

                return entries.stream()
                                .map(DiaryResponse::new)
                                .toList();
        }

        // GET DIARY BY ID
        @Transactional(readOnly = true)
        public DiaryResponse getDiaryById(
                        Long diaryId,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                DiaryEntry entry = diaryRepository.findByIdAndUserId(
                                diaryId,
                                user.getId()).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                "Diary entry not found"));

                return new DiaryResponse(entry);
        }

        // UPDATE DIARY
        @Transactional
        public DiaryResponse updateDiary(
                        Long diaryId,
                        UpdateDiaryRequest request,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                DiaryEntry entry = diaryRepository.findByIdAndUserId(
                                diaryId,
                                user.getId()).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                "Diary entry not found"));

                entry.setTitle(request.getTitle().trim());
                entry.setContent(request.getContent().trim());
                entry.setMood(request.getMood());
                entry.setFavourite(request.isFavourite());

                DiaryEntry updatedEntry = diaryRepository.save(entry);

                return new DiaryResponse(updatedEntry);
        }

        // DELETE DIARY
        @Transactional
        public void deleteDiary(
                        Long diaryId,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                DiaryEntry entry = diaryRepository.findByIdAndUserId(
                                diaryId,
                                user.getId()).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                "Diary entry not found"));

                diaryRepository.delete(entry);
        }

        @Transactional
        public DiaryResponse toggleFavourite(
                        Long diaryId,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                DiaryEntry entry = diaryRepository.findByIdAndUserId(
                                diaryId,
                                user.getId()).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                "Diary entry not found"));

                entry.setFavourite(!entry.isFavourite());

                DiaryEntry updatedEntry = diaryRepository.save(entry);

                return new DiaryResponse(updatedEntry);
        }

        @Transactional(readOnly = true)
        public List<DiaryResponse> getFavouriteDiaries(
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                List<DiaryEntry> entries = diaryRepository
                                .findAllByUserIdAndFavouriteTrueOrderByCreatedAtDesc(
                                                user.getId());

                return entries.stream()
                                .map(DiaryResponse::new)
                                .toList();
        }

        @Transactional(readOnly = true)
        public List<DiaryResponse> getDiariesByMood(
                        Moods mood,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                List<DiaryEntry> entries = diaryRepository
                                .findAllByUserIdAndMoodOrderByCreatedAtDesc(
                                                user.getId(),
                                                mood);

                return entries.stream()
                                .map(DiaryResponse::new)
                                .toList();
        }

        @Transactional(readOnly = true)
        public List<DiaryResponse> searchDiaries(
                        String keyword,
                        Authentication authentication) {

                User user = getAuthenticatedUser(authentication);

                if (!StringUtils.hasText(keyword)) {
                        throw new IllegalArgumentException(
                                        "Search keyword cannot be empty");
                }

                String searchKeyword = keyword.trim();

                if (searchKeyword.length() > 100) {
                        throw new IllegalArgumentException(
                                        "Search keyword cannot exceed 100 characters");
                }

                List<DiaryEntry> entries = diaryRepository.searchDiaries(
                                user.getId(),
                                searchKeyword);

                return entries.stream()
                                .map(DiaryResponse::new)
                                .toList();
        }

        @Transactional(readOnly = true)
        public DiaryStatsResponse getDiaryStats(Authentication authentication) {

                User user = getAuthenticatedUser(authentication);
                Long userId = user.getId();

                // Total entries
                long totalEntries = diaryRepository.countByUserId(userId);

                // Total favourite entries
                long totalFavourites = diaryRepository.countByUserIdAndFavouriteTrue(userId);

                // Mood-wise statistics
                Map<Moods, Long> moodStats = new EnumMap<>(Moods.class);

                for (Moods mood : Moods.values()) {

                        long count = diaryRepository.countByUserIdAndMood(userId, mood);

                        moodStats.put(mood, count);
                }

                // First diary entry date
                LocalDateTime firstEntryDate = diaryRepository
                                .findFirstByUserIdOrderByCreatedAtAsc(userId)
                                .map(DiaryEntry::getCreatedAt)
                                .orElse(null);

                // Latest diary entry date
                LocalDateTime latestEntryDate = diaryRepository
                                .findFirstByUserIdOrderByCreatedAtDesc(userId)
                                .map(DiaryEntry::getCreatedAt)
                                .orElse(null);

                return new DiaryStatsResponse(
                                totalEntries,
                                totalFavourites,
                                moodStats,
                                firstEntryDate,
                                latestEntryDate);
        }

}