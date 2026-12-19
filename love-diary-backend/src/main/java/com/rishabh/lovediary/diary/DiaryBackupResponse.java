
package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;
import java.util.List;

public class DiaryBackupResponse {

    private String backupVersion;
    private LocalDateTime exportedAt;
    private List<BackupDiaryEntry> entries;

    public DiaryBackupResponse(
            String backupVersion,
            LocalDateTime exportedAt,
            List<BackupDiaryEntry> entries) {

        this.backupVersion = backupVersion;
        this.exportedAt = exportedAt;
        this.entries = entries;
    }

    public String getBackupVersion() {
        return backupVersion;
    }

    public LocalDateTime getExportedAt() {
        return exportedAt;
    }

    public List<BackupDiaryEntry> getEntries() {
        return entries;
    }
}
