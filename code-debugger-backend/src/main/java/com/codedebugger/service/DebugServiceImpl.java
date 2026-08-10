package com.codedebugger.service;

import java.time.LocalDateTime;

import com.codedebugger.model.DebugHistory;
import com.codedebugger.repository.DebugHistoryRepository;
import com.codedebugger.dto.DebugRequest;
import com.codedebugger.dto.DebugResponse;
import com.codedebugger.util.CodeExecutor;

import org.springframework.stereotype.Service;

@Service
public class DebugServiceImpl implements DebugService {

    private final CodeExecutor codeExecutor;
    private final GeminiService geminiService;
    private final DebugHistoryRepository debugHistoryRepository;


    public DebugServiceImpl(
            CodeExecutor codeExecutor,
            GeminiService geminiService,
            DebugHistoryRepository debugHistoryRepository
    ) {
        this.codeExecutor = codeExecutor;
        this.geminiService = geminiService;
        this.debugHistoryRepository = debugHistoryRepository;
    }


    // ==========================
    // DEBUG CODE + GEMINI ANALYSIS
    // ==========================
    @Override
    public DebugResponse debugCode(DebugRequest request) {

        System.out.println("Language received: " + request.getLanguage());

        DebugResponse response;


        if ("java".equalsIgnoreCase(request.getLanguage())) {

            response = codeExecutor.executeJava(request.getCode());

        }
        else if ("python".equalsIgnoreCase(request.getLanguage())) {

            response = codeExecutor.executePython(request.getCode());

        }
        else if ("javascript".equalsIgnoreCase(request.getLanguage())) {

            response = codeExecutor.executeJavaScript(request.getCode());

        }
        else if ("c".equalsIgnoreCase(request.getLanguage())) {

            response = codeExecutor.executeC(request.getCode());

        }
        else if ("cpp".equalsIgnoreCase(request.getLanguage())
                || "c++".equalsIgnoreCase(request.getLanguage())) {

            response = codeExecutor.executeCpp(request.getCode());

        }
        else {

            response = new DebugResponse();
            response.setSuccess(false);
            response.setError("Language not supported yet.");

            return response;
        }



        // Gemini AI Analysis

        String aiAnalysis = geminiService.analyzeCode(
                request.getLanguage(),
                request.getCode(),
                response.getOutput(),
                response.getError()
        );


        response.setAiAnalysis(aiAnalysis);


        response.setExplanation(
                extractSection(
                        aiAnalysis,
                        "[EXPLANATION]",
                        "[SUGGESTED_FIX]"
                )
        );


        response.setSuggestion(
                extractSection(
                        aiAnalysis,
                        "[SUGGESTED_FIX]",
                        "[CORRECTED_CODE]"
                )
        );


        response.setCorrectedCode(
                extractSection(
                        aiAnalysis,
                        "[CORRECTED_CODE]",
                        null
                )
        );



        // Save History

        DebugHistory history = new DebugHistory();

        history.setLanguage(request.getLanguage());
        history.setCode(request.getCode());
        history.setOutput(response.getOutput());
        history.setError(response.getError());
        history.setExplanation(response.getExplanation());
        history.setSuggestion(response.getSuggestion());
        history.setCorrectedCode(response.getCorrectedCode());
        history.setCreatedAt(LocalDateTime.now());


        debugHistoryRepository.save(history);


        return response;
    }




    // ==========================
    // ONLY RUN CODE
    // ==========================
    @Override
    public DebugResponse runCode(DebugRequest request) {


        if ("java".equalsIgnoreCase(request.getLanguage())) {

            return codeExecutor.executeJava(request.getCode());

        }


        if ("python".equalsIgnoreCase(request.getLanguage())) {

            return codeExecutor.executePython(request.getCode());

        }


        if ("javascript".equalsIgnoreCase(request.getLanguage())) {

            return codeExecutor.executeJavaScript(request.getCode());

        }


        if ("c".equalsIgnoreCase(request.getLanguage())) {

            return codeExecutor.executeC(request.getCode());

        }


        if ("cpp".equalsIgnoreCase(request.getLanguage())
                || "c++".equalsIgnoreCase(request.getLanguage())) {

            return codeExecutor.executeCpp(request.getCode());

        }



        DebugResponse response = new DebugResponse();

        response.setSuccess(false);
        response.setError("Language not supported.");

        return response;
    }





    // ==========================
    // EXTRACT GEMINI RESPONSE
    // ==========================
    private String extractSection(
            String text,
            String startMarker,
            String endMarker
    ) {

        if (text == null || !text.contains(startMarker)) {
            return null;
        }


        int start =
                text.indexOf(startMarker)
                        + startMarker.length();


        int end = endMarker == null
                ? text.length()
                : text.indexOf(endMarker, start);



        if (end == -1) {
            end = text.length();
        }



        return text.substring(start, end).trim();
    }

}