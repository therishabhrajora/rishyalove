package com.rishabh.lovediary.diary;

import java.time.LocalDateTime;

import com.rishabh.lovediary.diary.DiaryEntry;

public class DiaryResponse {

    private Long id;
    private String title;
    private String content;
    private Moods mood;
    private boolean favourite;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public DiaryResponse(DiaryEntry entry) {

        this.id = entry.getId();
        this.title = entry.getTitle();
        this.content = entry.getContent();
        this.mood = entry.getMood();
        this.favourite = entry.isFavourite();
        this.createdAt = entry.getCreatedAt();
        this.updatedAt = entry.getUpdatedAt();
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
    }

    public Moods getMood() {
        return mood;
    }

    public boolean isFavourite() {
        return favourite;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}