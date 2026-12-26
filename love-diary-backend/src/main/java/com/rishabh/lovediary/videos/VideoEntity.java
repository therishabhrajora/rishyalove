package com.rishabh.lovediary.videos;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "videos")
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class VideoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 500)
    private String src; // Video file URL or path

    @Column(length = 500)
    private String poster; // Cover/thumbnail image URL (replaces coverPhoto)

    @Column(length = 200)
    private String title; // e.g., "A little reel of my favorite us."

    @Column(length = 500)
    private String subtitle; // Subtitle copy below the heading

    @Column(length = 100)
    private String dateLabel; // Pill badge text, e.g., "OUR SPECIAL REEL"

    @Column(length = 500)
    private String note; // Italic quote in the card footer (replaces caption)

    @Builder.Default
    @Column(nullable = false)
    private Boolean isPortrait = false; // true for 9:16 vertical phone videos
}
