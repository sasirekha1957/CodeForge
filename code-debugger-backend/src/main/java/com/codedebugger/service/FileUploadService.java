package com.codedebugger.service;

import com.codedebugger.dto.FileUploadRequest;
import com.codedebugger.model.FileUpload;
import com.codedebugger.repository.FileUploadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class FileUploadService {

    @Autowired
    private FileUploadRepository fileUploadRepository;

    public String uploadCode(FileUploadRequest request) {

        FileUpload fileUpload = new FileUpload();

        fileUpload.setFileName(request.getFileName());
        fileUpload.setLanguage(request.getLanguage());
        fileUpload.setCode(request.getCode());
        fileUpload.setUploadedAt(LocalDateTime.now());

        fileUploadRepository.save(fileUpload);

        return "Code Uploaded Successfully";
    }
}