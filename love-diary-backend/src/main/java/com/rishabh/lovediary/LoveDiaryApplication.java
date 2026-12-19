package com.rishabh.lovediary;

import java.util.TimeZone;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class LoveDiaryApplication {

    public static void main(String[] args) {
         TimeZone.setDefault(TimeZone.getTimeZone("Asia/Kolkata"));
        SpringApplication.run(LoveDiaryApplication.class, args);
        System.out.println("Love Diary Backend Started Successfully!");
    }
}
