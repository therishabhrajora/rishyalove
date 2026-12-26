package com.rishabh.lovediary.photos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PhotoEntityRepository extends JpaRepository<PhotosEntity,Long>{
     List<PhotosEntity> findAllByOrderByDisplayOrderAscIdAsc();
}
