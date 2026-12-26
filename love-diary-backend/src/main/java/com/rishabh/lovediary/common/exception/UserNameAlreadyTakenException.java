package com.rishabh.lovediary.common.exception;

public class UserNameAlreadyTakenException extends RuntimeException {
    public  UserNameAlreadyTakenException(String message){
        super(message);
    }
}
