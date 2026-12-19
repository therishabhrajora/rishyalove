package com.rishabh.lovediary.auth;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
@Builder
public class RegisterResponseDTO {

    private Long id;
    private String username;
    private String email;
    private LocalDateTime createdAt;
    private String message;


}