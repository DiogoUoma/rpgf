package br.com.diogo.rpgf.service;

import br.com.diogo.rpgf.database.entity.RpgStoryEntity;
import br.com.diogo.rpgf.database.entity.UserEntity;
import br.com.diogo.rpgf.database.repository.RpgStoryRepository;
import br.com.diogo.rpgf.dto.RpgStoryDto;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RpgStoryService {

    private final RpgStoryRepository rpgStoryRepository;

    public RpgStoryEntity create(RpgStoryDto data, UserEntity user) {
        RpgStoryEntity newStory = RpgStoryEntity.builder()
                .campaingTitle(data.campaignTitle())
                .sessionNumber(data.sessionNumber())
                .gameDate(data.gameDate())
                .summary(data.summary())
                .user(user)
                .build();

        return rpgStoryRepository.save(newStory);
    }

    public List<RpgStoryEntity> findAllByUser(UserEntity user) {
        return rpgStoryRepository.findByUser(user);
    }

}
