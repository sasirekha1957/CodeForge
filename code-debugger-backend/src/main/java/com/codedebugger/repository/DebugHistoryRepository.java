package com.codedebugger.repository;

import com.codedebugger.model.DebugHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DebugHistoryRepository extends JpaRepository<DebugHistory, Long> {

}