package com.rishabh.lovediary.diary;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/diary")
public class DiaryController {

    private final DiaryService diaryService;

    public DiaryController(DiaryService diaryService) {
        this.diaryService = diaryService;
    }

    // CREATE DIARY
    @PostMapping
    public ResponseEntity<DiaryResponse> createDiary(
            @Valid @RequestBody DiaryRequest request,
            Authentication authentication) {
            System.out.println("=============="+request);

        DiaryResponse response = diaryService.createDiary(
                request,
                authentication);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // GET ALL DIARIES
    @GetMapping
    public ResponseEntity<List<DiaryResponse>> getAllDiaries(
            Authentication authentication) {

        List<DiaryResponse> response = diaryService.getAllDiaries(authentication);

        return ResponseEntity.ok(response);
    }

    // GET DIARY BY ID
    @GetMapping("/{id}")
    public ResponseEntity<DiaryResponse> getDiaryById(
            @PathVariable Long id,
            Authentication authentication) {

        DiaryResponse response = diaryService.getDiaryById(
                id,
                authentication);

        return ResponseEntity.ok(response);
    }

    // UPDATE DIARY
    @PutMapping("/{id}")
    public ResponseEntity<DiaryResponse> updateDiary(
            @PathVariable Long id,
            @Valid @RequestBody UpdateDiaryRequest request,
            Authentication authentication) {

        DiaryResponse response = diaryService.updateDiary(
                id,
                request,
                authentication);

        return ResponseEntity.ok(response);
    }

    // DELETE DIARY
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDiary(
            @PathVariable Long id,
            Authentication authentication) {

        diaryService.deleteDiary(id, authentication);

        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/favourite")
    public ResponseEntity<DiaryResponse> toggleFavourite(
            @PathVariable Long id,
            Authentication authentication) {

        DiaryResponse response = diaryService.toggleFavourite(
                id,
                authentication);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/favourites")
    public ResponseEntity<List<DiaryResponse>> getFavouriteDiaries(
            Authentication authentication) {

        List<DiaryResponse> response = diaryService.getFavouriteDiaries(authentication);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/mood/{mood}")
    public ResponseEntity<List<DiaryResponse>> getDiariesByMood(
            @PathVariable Moods mood,
            Authentication authentication) {

        List<DiaryResponse> response = diaryService.getDiariesByMood(
                mood,
                authentication);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<List<DiaryResponse>> searchDiaries(
            @RequestParam String keyword,
            Authentication authentication) {

        List<DiaryResponse> response = diaryService.searchDiaries(
                keyword,
                authentication);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/stats")
    public ResponseEntity<DiaryStatsResponse> getDiaryStats(
            Authentication authentication) {

        DiaryStatsResponse response = diaryService.getDiaryStats(authentication);

        return ResponseEntity.ok(response);
    }

}