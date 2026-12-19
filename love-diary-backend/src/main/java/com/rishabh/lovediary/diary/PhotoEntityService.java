package com.rishabh.lovediary.diary;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PhotoEntityService {
    private final PhotoEntityRepository photosRepository;

    public List<PhotosEntity> getAllPhotos() {
        return photosRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public PhotosEntity getPhotoById(Long id) {
        return photosRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Photo not found with id: " + id));
    }
}
