package br.com.diogo.rpgf.controller;

import br.com.diogo.rpgf.database.entity.UserEntity;
import br.com.diogo.rpgf.database.repository.UserRepository;
import br.com.diogo.rpgf.dto.LoginRequestDto;
import br.com.diogo.rpgf.dto.LoginResponseDto;
import br.com.diogo.rpgf.dto.RegisterRequestDto;
import br.com.diogo.rpgf.security.TokenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;

    @PostMapping("/register")
    public ResponseEntity<UserEntity> register(@RequestBody @Valid RegisterRequestDto data) {

        System.out.println("Chegou no Register");

        if(userRepository.findByEmail(data.email()) != null) {
            return ResponseEntity.badRequest().build();
        }

        UserEntity user = new UserEntity();
        user.setEmail(data.email());
        user.setName(data.name());
        user.setPassword(passwordEncoder.encode(data.password()));

        UserEntity savedUser = userRepository.save(user);

        return ResponseEntity.ok(savedUser);

    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody @Valid LoginRequestDto data) {
        var authenticationToken = new UsernamePasswordAuthenticationToken(data.email(), data.password());

        var authentication = authenticationManager.authenticate(authenticationToken);

        var token = tokenService.generateToken((UserEntity) authentication.getPrincipal());

        return ResponseEntity.ok(new LoginResponseDto(token));
    }

}
