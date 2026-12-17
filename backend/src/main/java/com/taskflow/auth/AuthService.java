package com.taskflow.auth;
import com.taskflow.user.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class AuthService {
 private final UserRepository users;private final PasswordEncoder encoder;private final JwtService jwt;
 public AuthService(UserRepository users,PasswordEncoder encoder,JwtService jwt){this.users=users;this.encoder=encoder;this.jwt=jwt;}
 public AuthDtos.AuthResponse register(AuthDtos.RegisterRequest r){
  String email=r.email().trim().toLowerCase();if(users.existsByEmail(email))throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already registered");
  AppUser u=users.save(new AppUser(r.name().trim(),email,encoder.encode(r.password())));return response(u);
 }
 public AuthDtos.AuthResponse login(AuthDtos.LoginRequest r){
  AppUser u=users.findByEmail(r.email().trim().toLowerCase()).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password"));
  if(!encoder.matches(r.password(),u.getPasswordHash()))throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password");return response(u);
 }
 private AuthDtos.AuthResponse response(AppUser u){return new AuthDtos.AuthResponse(jwt.generate(u.getEmail()),u.getName(),u.getEmail());}
}
