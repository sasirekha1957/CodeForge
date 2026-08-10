package com.codedebugger.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "debug_history")
public class DebugHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String language;


    @Column(columnDefinition = "LONGTEXT")
    private String code;


    @Column(columnDefinition = "LONGTEXT")
    private String output;


    @Column(columnDefinition = "LONGTEXT")
    private String error;


    @Column(columnDefinition = "LONGTEXT")
    private String explanation;


    @Column(columnDefinition = "LONGTEXT")
    private String suggestion;


    @Column(columnDefinition = "LONGTEXT")
    private String correctedCode;


    private LocalDateTime createdAt;


    // Default constructor
    public DebugHistory() {

    }


    // Getters and Setters

    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public String getLanguage() {
        return language;
    }


    public void setLanguage(String language) {
        this.language = language;
    }


    public String getCode() {
        return code;
    }


    public void setCode(String code) {
        this.code = code;
    }


    public String getOutput() {
        return output;
    }


    public void setOutput(String output) {
        this.output = output;
    }


    public String getError() {
        return error;
    }


    public void setError(String error) {
        this.error = error;
    }


    public String getExplanation() {
        return explanation;
    }


    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }


    public String getSuggestion() {
        return suggestion;
    }


    public void setSuggestion(String suggestion) {
        this.suggestion = suggestion;
    }


    public String getCorrectedCode() {
        return correctedCode;
    }


    public void setCorrectedCode(String correctedCode) {
        this.correctedCode = correctedCode;
    }


    public LocalDateTime getCreatedAt() {
        return createdAt;
    }


    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}