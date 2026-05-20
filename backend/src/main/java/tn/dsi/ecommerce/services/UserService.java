package tn.dsi.ecommerce.services;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import tn.dsi.ecommerce.dto.RegisterRequest;
import tn.dsi.ecommerce.models.Role;
import tn.dsi.ecommerce.models.User;
import tn.dsi.ecommerce.repositories.UserRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    public User register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.email())) {
            throw new RuntimeException("Email déjà utilisé: " + req.email());
        }
        User user = User.builder()
            .displayName(req.username())
            .email(req.email())
            .password(passwordEncoder.encode(req.password()))
            .role(Role.USER)
            .build();
        return userRepository.save(user);
    }

    public User registerAdmin(RegisterRequest req) {
        User user = User.builder()
            .displayName(req.username())
            .email(req.email())
            .password(passwordEncoder.encode(req.password()))
            .role(Role.ADMIN)
            .build();
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found: " + id));
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
