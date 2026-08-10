package com.codedebugger.service;

import com.codedebugger.dto.DebugRequest;
import com.codedebugger.dto.DebugResponse;

public interface DebugService {

    DebugResponse debugCode(DebugRequest request);
    DebugResponse runCode(DebugRequest request);
}