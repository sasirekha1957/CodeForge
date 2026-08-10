package com.codedebugger.util;

import com.codedebugger.dto.DebugResponse;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Path;

@Component
public class CodeExecutor {

    private final ErrorAnalyzer errorAnalyzer;

    public CodeExecutor(ErrorAnalyzer errorAnalyzer) {
        this.errorAnalyzer = errorAnalyzer;
    }

    public DebugResponse executeJava(String code) {

        DebugResponse response = new DebugResponse();

        try {

            // Create temporary directory
            Path tempDir = Files.createTempDirectory("code-debugger-");

            // Create Main.java
            File javaFile = new File(tempDir.toFile(), "Main.java");

            // Write Java code into Main.java
            FileWriter writer = new FileWriter(javaFile);
            writer.write(code);
            writer.close();

            // Compile Main.java
            ProcessBuilder compileProcess = new ProcessBuilder(
                    "javac",
                    javaFile.getAbsolutePath()
            );

            compileProcess.directory(tempDir.toFile());

            Process process = compileProcess.start();

            int exitCode = process.waitFor();

            // ==========================
            // Compilation Successful
            // ==========================
            if (exitCode == 0) {

                ProcessBuilder runProcess = new ProcessBuilder(
                        "java",
                        "-cp",
                        tempDir.toString(),
                        "Main"
                );

                runProcess.directory(tempDir.toFile());

                Process run = runProcess.start();

                int runExitCode = run.waitFor();

                // ==========================
                // Program Executed Successfully
                // ==========================
                if (runExitCode == 0) {

                    String output = new String(run.getInputStream().readAllBytes());

                    response.setSuccess(true);
                    response.setOutput(output.trim());
                    response.setError(null);
                    response.setExplanation("Program executed successfully.");

                }

                // ==========================
                // Runtime Error
                // ==========================
                else {

                    String runtimeError =
                            new String(run.getErrorStream().readAllBytes());

                    String cleanError = runtimeError;

                    if (runtimeError.contains("\n")) {
                        cleanError =
                                runtimeError.substring(0, runtimeError.indexOf("\n"));
                    }

                    response.setSuccess(false);
                    response.setOutput(null);
                    response.setError(cleanError);
                    response.setExplanation(
                            errorAnalyzer.explainError(cleanError)
                    );

                }

            }

            // ==========================
            // Compilation Error
            // ==========================
            else {

                String compileError =
                        new String(process.getErrorStream().readAllBytes());

                response.setSuccess(false);
                response.setOutput(null);
                response.setError(compileError);
                response.setExplanation(
                        errorAnalyzer.explainError(compileError)
                );

            }

        }

        // ==========================
        // Internal Error
        // ==========================
        catch (Exception e) {

            response.setSuccess(false);
            response.setOutput(null);
            response.setError(e.getMessage());
            response.setExplanation("Internal server error.");

        }

        return response;

    }
    public DebugResponse executePython(String code) {

        DebugResponse response = new DebugResponse();

        try {

            // Create temporary directory
            Path tempDir = Files.createTempDirectory("code-debugger-");

            // Create main.py
            File pythonFile = new File(tempDir.toFile(), "main.py");

            // Write Python code
            FileWriter writer = new FileWriter(pythonFile);
            writer.write(code);
            writer.close();

            // Run Python
            ProcessBuilder runProcess = new ProcessBuilder(
                    "python",
                    pythonFile.getAbsolutePath()
            );

            runProcess.directory(tempDir.toFile());

            Process process = runProcess.start();

            int exitCode = process.waitFor();

            if (exitCode == 0) {

                String output = new String(process.getInputStream().readAllBytes());

                response.setSuccess(true);
                response.setOutput(output.trim());
                response.setError(null);
                response.setExplanation("Program executed successfully.");

            } else {

                String error = new String(process.getErrorStream().readAllBytes());

                response.setSuccess(false);
                response.setOutput(null);
                response.setError(error);
                response.setExplanation(
                        errorAnalyzer.explainError(error)
                );

            }

        } catch (Exception e) {

            response.setSuccess(false);
            response.setOutput(null);
            response.setError(e.getMessage());
            response.setExplanation("Internal server error.");

        }

        return response;
    }
    public DebugResponse executeJavaScript(String code) {

        DebugResponse response = new DebugResponse();

        try {

            // Create temporary directory
            Path tempDir = Files.createTempDirectory("code-debugger-");

            // Create main.js
            File jsFile = new File(tempDir.toFile(), "main.js");

            // Write JavaScript code
            FileWriter writer = new FileWriter(jsFile);
            writer.write(code);
            writer.close();

            // Execute using Node.js
            ProcessBuilder runProcess = new ProcessBuilder(
                    "node",
                    jsFile.getAbsolutePath()
            );

            runProcess.directory(tempDir.toFile());

            Process process = runProcess.start();

            int exitCode = process.waitFor();

            if (exitCode == 0) {

                String output = new String(process.getInputStream().readAllBytes());

                response.setSuccess(true);
                response.setOutput(output.trim());
                response.setError(null);
                response.setExplanation("Program executed successfully.");

            } else {

                String error = new String(process.getErrorStream().readAllBytes());

                response.setSuccess(false);
                response.setOutput(null);
                response.setError(error);
                response.setExplanation(
                        errorAnalyzer.explainError(error)
                );
            }

        } catch (Exception e) {

            response.setSuccess(false);
            response.setOutput(null);
            response.setError(e.getMessage());
            response.setExplanation("Internal server error.");
        }

        return response;
    }
    public DebugResponse executeC(String code) {

        DebugResponse response = new DebugResponse();

        try {

            Path tempDir = Files.createTempDirectory("code-debugger-");

            // Create main.c
            File cFile = new File(tempDir.toFile(), "main.c");

            FileWriter writer = new FileWriter(cFile);
            writer.write(code);
            writer.close();
            File exe = new File(tempDir.toFile(), "main.exe");

            // Compile C code
            ProcessBuilder compileProcess = new ProcessBuilder(
                    "gcc",
                    cFile.getAbsolutePath(),
                    "-o",
                    exe.getAbsolutePath()
            );

            compileProcess.directory(tempDir.toFile());

            Process compile = compileProcess.start();

            int compileExitCode = compile.waitFor();
            System.out.println("Compile exit code: " + compileExitCode);
            System.out.println("Exe exists: " + exe.exists());

            // Compilation successful
            if (compileExitCode == 0) {


                File exeFile = new File(tempDir.toFile(), "main.exe");

                ProcessBuilder runProcess = new ProcessBuilder(
                        exeFile.getAbsolutePath()
                );

                runProcess.directory(tempDir.toFile());

                Process run = runProcess.start();

                int runExitCode = run.waitFor();


                if(runExitCode == 0){

                    String output =
                            new String(run.getInputStream().readAllBytes());


                    response.setSuccess(true);
                    response.setOutput(output.trim());
                    response.setError(null);
                    response.setExplanation(
                            "Program executed successfully."
                    );

                }
                else{

                    String error =
                            new String(run.getErrorStream().readAllBytes());


                    response.setSuccess(false);
                    response.setOutput(null);
                    response.setError(error);
                    response.setExplanation(
                            errorAnalyzer.explainError(error)
                    );
                }


            }

            // Compilation error
            else {

                String error =
                        new String(compile.getErrorStream().readAllBytes());


                response.setSuccess(false);
                response.setOutput(null);
                response.setError(error);
                response.setExplanation(
                        errorAnalyzer.explainError(error)
                );

            }


        }
        catch(Exception e){

            response.setSuccess(false);
            response.setOutput(null);
            response.setError(e.getMessage());
            response.setExplanation(
                    "Internal server error."
            );

        }


        return response;
    }
    public DebugResponse executeCpp(String code) {

        DebugResponse response = new DebugResponse();

        try {

            Path tempDir = Files.createTempDirectory("code-debugger-");


            // Create main.cpp
            File cppFile =
                    new File(tempDir.toFile(), "main.cpp");


            FileWriter writer = new FileWriter(cppFile);
            writer.write(code);
            writer.close();



            // Compile C++
            File exeFile = new File(tempDir.toFile(), "main.exe");

            ProcessBuilder compileProcess =
                    new ProcessBuilder(
                            "g++",
                            cppFile.getAbsolutePath(),
                            "-o",
                            exeFile.getAbsolutePath()
                    );




            Process compile =
                    compileProcess.start();


            int compileExitCode =
                    compile.waitFor();

            System.out.println("Compile exit code: " + compileExitCode);
            System.out.println("Exe created: " + exeFile.exists());

            if(compileExitCode == 0){



                ProcessBuilder runProcess =
                        new ProcessBuilder(
                                exeFile.getAbsolutePath()
                        );

                runProcess.directory(tempDir.toFile());


                Process run =
                        runProcess.start();


                int runExitCode =
                        run.waitFor();



                if(runExitCode == 0){


                    String output =
                            new String(
                                    run.getInputStream()
                                            .readAllBytes()
                            );


                    response.setSuccess(true);
                    response.setOutput(output.trim());
                    response.setError(null);
                    response.setExplanation(
                            "Program executed successfully."
                    );

                }
                else{


                    String error =
                            new String(
                                    run.getErrorStream()
                                            .readAllBytes()
                            );


                    response.setSuccess(false);
                    response.setOutput(null);
                    response.setError(error);
                    response.setExplanation(
                            errorAnalyzer.explainError(error)
                    );

                }


            }
            else{


                String error =
                        new String(
                                compile.getErrorStream()
                                        .readAllBytes()
                        );


                response.setSuccess(false);
                response.setOutput(null);
                response.setError(error);
                response.setExplanation(
                        errorAnalyzer.explainError(error)
                );

            }


        }
        catch(Exception e){

            response.setSuccess(false);
            response.setOutput(null);
            response.setError(e.getMessage());
            response.setExplanation(
                    "Internal server error."
            );

        }


        return response;
    }

}