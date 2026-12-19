package com.rishabh.lovediary.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.rishabh.lovediary.diary.DiaryEntry;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false, length = 255)
    private String password;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @OneToMany(
        mappedBy = "user",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    private List<DiaryEntry> diaryEntries = new ArrayList<>();

    public User() {
    }

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public void addDiaryEntry(DiaryEntry entry) {
        diaryEntries.add(entry);
        entry.setUser(this);
    }

    public void removeDiaryEntry(DiaryEntry entry) {
        diaryEntries.remove(entry);
        entry.setUser(null);
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<DiaryEntry> getDiaryEntries() {
        return diaryEntries;
    }
}