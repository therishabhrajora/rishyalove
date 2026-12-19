
package com.rishabh.lovediary.diary;

import java.io.IOException;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.Authentication;
import org.springframework.web.multipart.MultipartFile;


import com.rishabh.lovediary.entity.User;
import com.rishabh.lovediary.repository.UserRepository;

@Service
public class PhotoService {

    private final DiaryRepository diaryRepository;
    private final DiaryPhotoRepository photoRepository;
    private final UserRepository userRepository;
    private final PhotoStorageService storageService;

    public PhotoService(
            DiaryRepository diaryRepository,
            DiaryPhotoRepository photoRepository,
            UserRepository userRepository,
            PhotoStorageService storageService) {

        this.diaryRepository = diaryRepository;
        this.photoRepository = photoRepository;
        this.userRepository = userRepository;
        this.storageService = storageService;
    }

    private User getAuthenticatedUser(Authentication authentication) {

        String email = authentication.getName().toLowerCase();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));
    }

    private DiaryEntry getOwnedDiary(
            Long diaryId,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        return diaryRepository.findByIdAndUserId(
                diaryId, user.getId()
        ).orElseThrow(() ->
                new IllegalArgumentException("Diary entry not found"));
    }

    @Transactional
    public PhotoResponse uploadPhoto(
            Long diaryId,
            MultipartFile file,
            Authentication authentication) throws IOException {

        DiaryEntry diary = getOwnedDiary(diaryId, authentication);

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a photo");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException(
                    "Photo size must not exceed 5 MB");
        }

        String storedName = storageService.store(file);

        try {
            DiaryPhoto photo = new DiaryPhoto();

            photo.setOriginalFileName(file.getOriginalFilename());
            photo.setStoredFileName(storedName);
            photo.setContentType(file.getContentType());
            photo.setFileSize(file.getSize());
            photo.setFilePath(storedName);
            photo.setDiaryEntry(diary);

            DiaryPhoto saved = photoRepository.save(photo);

            return new PhotoResponse(saved);

        } catch (RuntimeException exception) {

            // Clean up the file if database saving fails
            storageService.delete(storedName);
            throw exception;
        }
    }

    @Transactional(readOnly = true)
    public List<PhotoResponse> getPhotos(
            Long diaryId,
            Authentication authentication) {

        DiaryEntry diary = getOwnedDiary(diaryId, authentication);

        return photoRepository
                .findAllByDiaryEntryIdOrderByUploadedAtDesc(diary.getId())
                .stream()
                .map(PhotoResponse::new)
                .toList();
    }

    @Transactional(readOnly = true)
    public DiaryPhoto getPhoto(
            Long photoId,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        return photoRepository
                .findByIdAndDiaryEntryUserId(photoId, user.getId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Photo not found"));
    }

    @Transactional
    public void deletePhoto(
            Long photoId,
            Authentication authentication) throws IOException {

        DiaryPhoto photo = getPhoto(photoId, authentication);

        storageService.delete(photo.getStoredFileName());

        photoRepository.delete(photo);
    }
}
