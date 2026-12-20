package com.omar.courier.service;

import com.omar.courier.dto.CreateUserRequest;
import com.omar.courier.dto.UserResponse;
import com.omar.courier.model.Role;
import com.omar.courier.model.User;
import com.omar.courier.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@Transactional
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User createUser(CreateUserRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already in use");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole());
        user.setActive(true);

        return userRepository.save(user);
    }

    public Optional<User> getUserById(Integer id) {
        return userRepository.findById(id);
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<User> getUsersByRole(Role role) {
        return userRepository.findByRole(role);
    }

    public List<User> getActiveCouriers() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == Role.COURIER && u.getActive())
                .toList();
    }

    public User updateUser(Integer id, User updates) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (updates.getFullName() != null) {
            user.setFullName(updates.getFullName());
        }
        if (updates.getPhone() != null) {
            user.setPhone(updates.getPhone());
        }
        if (updates.getProfilePictureUrl() != null) {
            user.setProfilePictureUrl(updates.getProfilePictureUrl());
        }
        if (updates.getActive() != null) {
            user.setActive(updates.getActive());
        }

        return userRepository.save(user);
    }

    public void deleteUser(Integer id) {
        userRepository.deleteById(id);
    }

    public User updateLocation(Integer courierId, Double latitude, Double longitude, Double accuracy, String address) {
        User user = userRepository.findById(courierId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setCurrentLatitude(latitude);
        user.setCurrentLongitude(longitude);
        user.setLastLocationUpdate(java.time.LocalDateTime.now());

        return userRepository.save(user);
    }
}
