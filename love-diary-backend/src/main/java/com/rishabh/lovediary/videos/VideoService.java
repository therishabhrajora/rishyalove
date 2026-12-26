package com.rishabh.lovediary.videos;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class VideoService {

    private final VideoRepository videoRepository;
    public List<VideoEntity> getAllVideos() {
      return  videoRepository.findAll();
    }


}
