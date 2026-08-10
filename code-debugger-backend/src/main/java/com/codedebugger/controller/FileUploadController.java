package com.codedebugger.controller;

import com.codedebugger.dto.FileUploadRequest;
import com.codedebugger.service.FileUploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/files")
@CrossOrigin(origins = "http://localhost:5173")
public class FileUploadController {

    @Autowired
    private FileUploadService fileUploadService;

    @PostMapping("/upload")
    public String uploadCode(@RequestBody FileUploadRequest request) {

        return fileUploadService.uploadCode(request);

    }
}