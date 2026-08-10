package com.codedebugger.service;

import com.codedebugger.dto.groq.GroqMessage;
import com.codedebugger.dto.groq.GroqRequest;
import com.codedebugger.dto.groq.GroqResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;

@Service
public class GeminiService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate;

    public GeminiService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public String analyzeCode(String language, String code, String output, String error) {

        String prompt = """
                You are an expert programming debugger.

                Analyze the following code.

                Return your answer EXACTLY in this format.

                [EXPLANATION]
                One short explanation (maximum 2 lines).

                [SUGGESTED_FIX]
                Explain the mistake and how to fix it in simple English (maximum 5 lines).

                [CORRECTED_CODE]
                Return ONLY the corrected source code.
                Do not use ```java or markdown.
                Do not add any extra headings.

                Language:
                %s

                Source Code:
                %s

                Program Output:
                %s

                Error:
                %s
                """.formatted(
                language,
                code,
                output == null ? "No Output" : output,
                error == null ? "No Error" : error
        );

        GroqMessage message = new GroqMessage("user", prompt);

        GroqRequest request = new GroqRequest(
                "llama-3.3-70b-versatile",
                Collections.singletonList(message)
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<GroqRequest> entity = new HttpEntity<>(request, headers);

        ResponseEntity<GroqResponse> response =
                restTemplate.postForEntity(
                        apiUrl,
                        entity,
                        GroqResponse.class
                );

        if (response.getBody() != null
                && response.getBody().getChoices() != null
                && !response.getBody().getChoices().isEmpty()) {

            return response.getBody()
                    .getChoices()
                    .get(0)
                    .getMessage()
                    .getContent();
        }

        return "Unable to analyze code.";
    }
}