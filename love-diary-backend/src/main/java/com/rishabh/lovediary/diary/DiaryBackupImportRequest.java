
package com.rishabh.lovediary.diary;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

public class DiaryBackupImportRequest {

    @NotEmpty(message = "Backup must contain diary entries")
    @Size(max = 1000, message = "Maximum 1000 entries per import")
    @Valid
    private List<BackupDiaryEntry> entries;

    public DiaryBackupImportRequest() {
    }

    public List<BackupDiaryEntry> getEntries() {
        return entries;
    }

    public void setEntries(List<BackupDiaryEntry> entries) {
        this.entries = entries;
    }
}
