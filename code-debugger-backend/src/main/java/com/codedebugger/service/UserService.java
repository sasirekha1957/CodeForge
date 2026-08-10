package com.codedebugger.service;
import java.util.Optional;
import com.codedebugger.dto.LoginRequest;
import com.codedebugger.dto.RegisterRequest;
import com.codedebugger.model.User;
import com.codedebugger.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.codedebugger.dto.ForgotPasswordRequest;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public String registerUser(RegisterRequest request) {

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public String loginUser(LoginRequest request) {

        Optional<User> user = userRepository.findByEmail(request.getEmail());

        if (user.isEmpty()) {
            return "Email not found";
        }

        if (!user.get().getPassword().equals(request.getPassword())) {
            return "Invalid Password";
        }

        return "Login Successful";
    }
    public String forgotPassword(ForgotPasswordRequest request) {

        Optional<User> user = userRepository.findByEmail(request.getEmail());

        if (user.isEmpty()) {
            return "Email not found";
        }

        User existingUser = user.get();

        existingUser.setPassword(request.getPassword());

        userRepository.save(existingUser);

        return "Password updated successfully";
    }

}