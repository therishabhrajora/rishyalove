package com.rishabh.lovediary.photos;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/photos")
@RequiredArgsConstructor

public class PhotoEntityController {
    private final PhotoEntityService photosService;

    @GetMapping
    public ResponseEntity<List<PhotosEntity>> getAllPhotos() {
        return ResponseEntity.ok(photosService.getAllPhotos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PhotosEntity> getPhotoById(@PathVariable Long id) {
        return ResponseEntity.ok(photosService.getPhotoById(id));
    }
}
