package com.codedebugger.service;

import com.codedebugger.model.DebugHistory;
import com.codedebugger.repository.DebugHistoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DebugHistoryServiceImpl implements DebugHistoryService {


    private final DebugHistoryRepository repository;


    public DebugHistoryServiceImpl(DebugHistoryRepository repository) {
        this.repository = repository;
    }


    @Override
    public DebugHistory saveHistory(DebugHistory history) {

        return repository.save(history);

    }


    @Override
    public List<DebugHistory> getAllHistory() {

        return repository.findAll();

    }


    @Override
    public void deleteHistory(Long id) {

        repository.deleteById(id);

    }

}