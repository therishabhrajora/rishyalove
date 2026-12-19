
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.Authentication;


import com.rishabh.lovediary.entity.User;
import com.rishabh.lovediary.repository.UserRepository;

@Service
public class DiaryBackupService {

    private final DiaryRepository diaryRepository;
    private final DiaryPhotoRepository photoRepository;
    private final UserRepository userRepository;

    public DiaryBackupService(
            DiaryRepository diaryRepository,
            DiaryPhotoRepository photoRepository,
            UserRepository userRepository) {

        this.diaryRepository = diaryRepository;
        this.photoRepository = photoRepository;
        this.userRepository = userRepository;
    }

    private User getAuthenticatedUser(Authentication authentication) {

        String email = authentication.getName().toLowerCase();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));
    }

    // EXPORT BACKUP
    @Transactional(readOnly = true)
    public DiaryBackupResponse exportBackup(
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        List<DiaryEntry> diaries =
                diaryRepository
                        .findAllByUserIdOrderByCreatedAtDesc(user.getId());

        List<BackupDiaryEntry> entries = diaries.stream()
                .map(diary -> {

                    List<BackupPhoto> photos =
                            photoRepository
                                    .findAllByDiaryEntryIdOrderByUploadedAtDesc(
                                            diary.getId())
                                    .stream()
                                    .map(photo -> new BackupPhoto(
                                            photo.getOriginalFileName(),
                                            photo.getContentType(),
                                            photo.getFileSize(),
                                            photo.getUploadedAt()
                                    ))
                                    .toList();

                    return new BackupDiaryEntry(
                            diary.getTitle(),
                            diary.getContent(),
                            diary.getMood(),
                            diary.isFavourite(),
                            diary.getCreatedAt(),
                            diary.getUpdatedAt(),
                            photos
                    );
                })
                .toList();

        return new DiaryBackupResponse(
                "1.0",
                LocalDateTime.now(),
                entries
        );
    }

    // IMPORT BACKUP
    @Transactional
    public int importBackup(
            DiaryBackupImportRequest request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        if (request.getEntries() == null ||
                request.getEntries().isEmpty()) {
            throw new IllegalArgumentException(
                    "Backup contains no entries");
        }

        if (request.getEntries().size() > 1000) {
            throw new IllegalArgumentException(
                    "Maximum 1000 entries allowed");
        }

        List<DiaryEntry> entries = request.getEntries()
                .stream()
                .map(backup -> {

                    if (backup.getTitle() == null ||
                            backup.getTitle().isBlank() ||
                            backup.getTitle().length() > 150) {
                        throw new IllegalArgumentException(
                                "Invalid diary title");
                    }

                    if (backup.getContent() == null ||
                            backup.getContent().isBlank()) {
                        throw new IllegalArgumentException(
                                "Diary content cannot be empty");
                    }

                    if (backup.getMood() == null) {
                        throw new IllegalArgumentException(
                                "Diary mood is required");
                    }

                    DiaryEntry diary = new DiaryEntry();

                    diary.setTitle(backup.getTitle().trim());
                    diary.setContent(backup.getContent());
                    diary.setMood(backup.getMood());
                    diary.setFavourite(backup.isFavourite());
                    diary.setUser(user);

                    // Entity lifecycle callbacks create fresh timestamps.
                    return diary;
                })
                .toList();

        diaryRepository.saveAll(entries);

        return entries.size();
    }
}
