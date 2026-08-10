package com.codedebugger.dto;

public class GeminiResponse {

    private String explanation;
    private String suggestedFix;
    private String correctedCode;
    private String bestPractice;

    public GeminiResponse() {
    }

    public GeminiResponse(String explanation, String suggestedFix,
                          String correctedCode, String bestPractice) {
        this.explanation = explanation;
        this.suggestedFix = suggestedFix;
        this.correctedCode = correctedCode;
        this.bestPractice = bestPractice;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public String getSuggestedFix() {
        return suggestedFix;
    }

    public void setSuggestedFix(String suggestedFix) {
        this.suggestedFix = suggestedFix;
    }

    public String getCorrectedCode() {
        return correctedCode;
    }

    public void setCorrectedCode(String correctedCode) {
        this.correctedCode = correctedCode;
    }

    public String getBestPractice() {
        return bestPractice;
    }

    public void setBestPractice(String bestPractice) {
        this.bestPractice = bestPractice;
    }
}