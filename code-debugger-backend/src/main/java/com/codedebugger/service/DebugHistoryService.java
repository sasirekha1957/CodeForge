package com.codedebugger.service;

import com.codedebugger.model.DebugHistory;

import java.util.List;

public interface DebugHistoryService {

    DebugHistory saveHistory(DebugHistory history);

    List<DebugHistory> getAllHistory();

    void deleteHistory(Long id);

}