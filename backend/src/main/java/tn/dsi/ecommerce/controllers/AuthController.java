package tn.dsi.ecommerce.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;
import tn.dsi.ecommerce.dto.AuthResponse;
import tn.dsi.ecommerce.dto.LoginRequest;
import tn.dsi.ecommerce.dto.RegisterRequest;
import tn.dsi.ecommerce.models.User;
import tn.dsi.ecommerce.security.JwtUtil;
import tn.dsi.ecommerce.services.UserService;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        try {
            User user = userService.register(req);
            String token = jwtUtil.generateToken(user);
            return ResponseEntity.ok(new AuthResponse(
                token, user.getRole().name(), user.getId(), user.getDisplayName()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email(), req.password()));
            User user = (User) userService.loadUserByUsername(req.email());
            String token = jwtUtil.generateToken(user);
            return ResponseEntity.ok(new AuthResponse(
                token, user.getRole().name(), user.getId(), user.getDisplayName()));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401).body("Email ou mot de passe incorrect");
        }
    }
}
