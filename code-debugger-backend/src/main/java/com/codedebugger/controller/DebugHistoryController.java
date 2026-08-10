package com.codedebugger.controller;

import com.codedebugger.model.DebugHistory;
import com.codedebugger.repository.DebugHistoryRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "http://localhost:5173")
public class DebugHistoryController {


    private final DebugHistoryRepository debugHistoryRepository;


    public DebugHistoryController(DebugHistoryRepository debugHistoryRepository) {
        this.debugHistoryRepository = debugHistoryRepository;
    }


    @GetMapping
    public List<DebugHistory> getHistory(){

        return debugHistoryRepository.findAll();

    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteHistory(
            @PathVariable Long id
    ){

        debugHistoryRepository.deleteById(id);

        return ResponseEntity.ok("Deleted successfully");

    }

}