
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;

public class BackupPhoto {

    private String originalFileName;
    private String contentType;
    private Long fileSize;
    private LocalDateTime uploadedAt;

    public BackupPhoto(
            String originalFileName,
            String contentType,
            Long fileSize,
            LocalDateTime uploadedAt) {

        this.originalFileName = originalFileName;
        this.contentType = contentType;
        this.fileSize = fileSize;
        this.uploadedAt = uploadedAt;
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

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }
}
