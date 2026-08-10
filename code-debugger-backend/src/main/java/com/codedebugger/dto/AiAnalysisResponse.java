package com.codedebugger.dto;

public class AiAnalysisResponse {

    private String explanation;
    private String suggestion;
    private String correctedCode;

    public AiAnalysisResponse() {
    }

    public AiAnalysisResponse(
            String explanation,
            String suggestion,
            String correctedCode
    ) {
        this.explanation = explanation;
        this.suggestion = suggestion;
        this.correctedCode = correctedCode;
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
}