package br.com.diogo.rpgf;

import br.com.diogo.rpgf.database.entity.RpgStoryEntity;
import br.com.diogo.rpgf.database.entity.UserEntity;
import br.com.diogo.rpgf.database.repository.RpgStoryRepository;
import br.com.diogo.rpgf.dto.RpgStoryDto;
import br.com.diogo.rpgf.service.RpgStoryService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RpgStoryServiceTest {

    @Mock
    private RpgStoryRepository rpgStoryRepository;

    @InjectMocks
    private RpgStoryService rpgStoryService;

    @Test
    void shouldCreateStory() {
        UserEntity user = new UserEntity();
        user.setId(1L);
        user.setEmail("teste@email.com");

        RpgStoryDto request = new RpgStoryDto(
                "Ordem paranormal",
                1,
                LocalDate.of(2026, 5, 24),
                "Resumo de Sessão"
        );

        RpgStoryEntity savedStory = RpgStoryEntity.builder()
                .id(1L)
                .campaingTitle(request.campaignTitle())
                .sessionNumber(request.sessionNumber())
                .gameDate(request.gameDate())
                .summary(request.summary())
                .user(user)
                .build();

        when(rpgStoryRepository.save(any(RpgStoryEntity.class)))
                .thenReturn(savedStory);

        RpgStoryEntity result = rpgStoryService.create(request, user);

        assertEquals("Ordem paranormal", result.getCampaingTitle());
        assertEquals(1L, result.getId());
        assertEquals(user, result.getUser());

        verify(rpgStoryRepository).save(any(RpgStoryEntity.class));
    }

}
