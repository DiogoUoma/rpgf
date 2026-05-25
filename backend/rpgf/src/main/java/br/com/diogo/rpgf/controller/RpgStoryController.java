package br.com.diogo.rpgf.controller;

import br.com.diogo.rpgf.database.entity.RpgStoryEntity;
import br.com.diogo.rpgf.database.entity.UserEntity;
import br.com.diogo.rpgf.dto.RpgStoryDto;
import br.com.diogo.rpgf.service.RpgStoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/story")
@RequiredArgsConstructor
public class RpgStoryController {

    private final RpgStoryService rpgStoryService;

    @PostMapping
    public ResponseEntity<RpgStoryEntity> create(@RequestBody @Valid RpgStoryDto data, Authentication authentication) {

        UserEntity user = (UserEntity) authentication.getPrincipal();

        RpgStoryEntity story = rpgStoryService.create(data, user);

        return ResponseEntity.ok(story);

    }

    @GetMapping
    public ResponseEntity<List<RpgStoryEntity>> findAll(Authentication authentication) {
        UserEntity user = (UserEntity) authentication.getPrincipal();

        List<RpgStoryEntity> stories = rpgStoryService.findAllByUser(user);

        return ResponseEntity.ok(stories);
    }

}
