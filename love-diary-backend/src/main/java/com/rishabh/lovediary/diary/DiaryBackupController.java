
package com.rishabh.lovediary.diary;



import jakarta.validation.Valid;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/diary/backup")
public class DiaryBackupController {

    private final DiaryBackupService backupService;

    public DiaryBackupController(DiaryBackupService backupService) {
        this.backupService = backupService;
    }

    // EXPORT
    @GetMapping("/export")
    public ResponseEntity<DiaryBackupResponse> exportBackup(
            Authentication authentication) {

        DiaryBackupResponse response =
                backupService.exportBackup(authentication);

        String filename =
                "love-diary-backup-" + LocalDate.now() + ".json";

        return ResponseEntity.ok()
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "attachment; filename=\"" + filename + "\""
                )
                .contentType(
                    new MediaType(
                        "application",
                        "json",
                        StandardCharsets.UTF_8
                    )
                )
                .body(response);
    }

    // IMPORT
    @PostMapping(
        value = "/import",
        consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> importBackup(
            @Valid @RequestBody DiaryBackupImportRequest request,
            Authentication authentication) {

        int importedCount =
                backupService.importBackup(request, authentication);

        return ResponseEntity.ok(
                importedCount + " diary entries imported successfully"
        );
    }
}
