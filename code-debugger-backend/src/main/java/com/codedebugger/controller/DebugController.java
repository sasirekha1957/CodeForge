package com.codedebugger.controller;

import com.codedebugger.dto.DebugRequest;
import com.codedebugger.dto.DebugResponse;
import com.codedebugger.service.DebugService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class DebugController {

    private final DebugService debugService;

    public DebugController(DebugService debugService) {
        this.debugService = debugService;
    }

    // Run code only
    @PostMapping("/run")
    public DebugResponse runCode(@RequestBody DebugRequest request) {
        return debugService.runCode(request);
    }

    // Run + AI Debug
    @PostMapping("/debug")
    public DebugResponse debugCode(@RequestBody DebugRequest request) {
        return debugService.debugCode(request);
    }
}