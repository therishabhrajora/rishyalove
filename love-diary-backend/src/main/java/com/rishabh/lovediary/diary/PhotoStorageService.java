
package com.rishabh.lovediary.diary;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class PhotoStorageService {

    private final Path storageLocation;

    public PhotoStorageService(
            @Value("${app.storage.photo-dir}") String storageDirectory) throws IOException {

        this.storageLocation = Paths.get(storageDirectory)
                .toAbsolutePath()
                .normalize();

        Files.createDirectories(storageLocation);
    }

    public String store(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        String contentType = file.getContentType();

        System.out.println("=======================" + contentType);

        if (contentType == null ||
                !(contentType.equals("image/jpeg") ||
                        contentType.equals("image/png"))) {

            throw new IllegalArgumentException(
                    "Only JPEG and PNG images are allowed");
        }

        String extension = contentType.equals("image/png")
                ? ".png"
                : ".jpg";

        // Never trust the original filename
        String storedFileName = UUID.randomUUID() + extension;

        Path targetPath = storageLocation
                .resolve(storedFileName)
                .normalize();

        if (!targetPath.startsWith(storageLocation)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.copy(file.getInputStream(), targetPath);

        return storedFileName;
    }

    public Path load(String storedFileName) {

        Path filePath = storageLocation
                .resolve(storedFileName)
                .normalize();

        if (!filePath.startsWith(storageLocation)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        return filePath;
    }

    public void delete(String storedFileName) throws IOException {

        Files.deleteIfExists(load(storedFileName));
    }
}
