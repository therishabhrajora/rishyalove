
package com.rishabh.lovediary.diary;

import java.io.IOException;
import java.nio.file.Files;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;


import java.util.List;

@RestController
@RequestMapping("/api/diary")
public class PhotoController {

    private final PhotoService photoService;
    private final PhotoStorageService storageService;

    public PhotoController(
            PhotoService photoService,
            PhotoStorageService storageService) {

        this.photoService = photoService;
        this.storageService = storageService;
    }

    @PostMapping(
        value = "/{diaryId}/photos",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<PhotoResponse> uploadPhoto(
            @PathVariable Long diaryId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {

        PhotoResponse response =
                photoService.uploadPhoto(
                        diaryId, file, authentication);

        return ResponseEntity.status(201).body(response);
    }

    @GetMapping("/{diaryId}/photos")
    public ResponseEntity<List<PhotoResponse>> getPhotos(
            @PathVariable Long diaryId,
            Authentication authentication) {

        return ResponseEntity.ok(
                photoService.getPhotos(diaryId, authentication)
        );
    }

    @GetMapping("/photos/{photoId}/file")
    public ResponseEntity<Resource> getPhotoFile(
            @PathVariable Long photoId,
            Authentication authentication) throws IOException {

        DiaryPhoto photo =
                photoService.getPhoto(photoId, authentication);

        var path = storageService.load(photo.getStoredFileName());
        Resource resource = new UrlResource(path.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            return ResponseEntity.notFound().build();
        }

        MediaType mediaType =
                MediaType.parseMediaType(photo.getContentType());

        return ResponseEntity.ok()
                .contentType(mediaType)
                .contentLength(Files.size(path))
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "inline; filename=\"photo-" + photoId + "\""
                )
                .body(resource);
    }

    @DeleteMapping("/photos/{photoId}")
    public ResponseEntity<Void> deletePhoto(
            @PathVariable Long photoId,
            Authentication authentication) throws IOException {

        photoService.deletePhoto(photoId, authentication);

        return ResponseEntity.noContent().build();
    }
}
