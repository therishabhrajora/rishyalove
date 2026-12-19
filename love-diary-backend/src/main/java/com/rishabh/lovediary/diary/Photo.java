package com.rishabh.lovediary.diary; // Update to match your package name

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "diary_photos")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Photo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "src", nullable = false, columnDefinition = "TEXT")
    private String src;

    @Column(name = "caption", length = 255)
    private String caption;

    @Column(name = "memory_date", length = 100)
    private String memoryDate;

    @Column(name = "display_order")
    @Builder.Default
    private Integer displayOrder = 0;
}
