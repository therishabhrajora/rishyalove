
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;

public class PhotoResponse {

    private Long id;
    private String originalFileName;
    private String contentType;
    private Long fileSize;
    private String photoUrl;
    private LocalDateTime uploadedAt;

    public PhotoResponse(DiaryPhoto photo) {

        this.id = photo.getId();
        this.originalFileName = photo.getOriginalFileName();
        this.contentType = photo.getContentType();
        this.fileSize = photo.getFileSize();

        this.photoUrl = "/api/diary/photos/" + photo.getId() + "/file";

        this.uploadedAt = photo.getUploadedAt();
    }

    public Long getId() {
        return id;
    }

    public String getOriginalFileName() {
        return originalFileName;
    }

    public String getContentType() {
        return contentType;
    }

    public Long getFileSize() {
        return fileSize;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }
}
